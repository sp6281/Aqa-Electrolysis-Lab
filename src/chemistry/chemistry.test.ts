import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CELL_ANATOMY_PARTS,
  ELECTROLYTE_EXPERIMENTS,
  evaluateElectrolysis,
  predictAqueousDischarge,
} from './electrolytes';
import {
  HALF_EQUATION_CHALLENGES,
  PRODUCT_CHALLENGES,
  gradeCellLabels,
  gradeHalfEquation,
  gradeProductPrediction,
} from './practice';
import {
  CRYOLITE_MIXTURE_MP_C,
  MIN_ANODE_MASS_PERCENT,
  PURE_ALUMINA_MP_C,
  createInitialAluminiumState,
  evaluateFurnaceState,
  replaceCarbonAnodes,
  stepAluminiumCell,
} from './aluminium';

test('solid ionic compound never conducts electricity even when DC power is on', () => {
  const pbbr2 = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'pbbr2-molten')!;
  const result = evaluateElectrolysis(pbbr2, 'solid', true, 12);
  assert.equal(result.canConduct, false);
  assert.equal(result.currentAmps, 0);
  assert.equal(result.cathodeOutcome, null);
  assert.equal(result.anodeOutcome, null);
});

test('molten lead(II) bromide produces lead at cathode and bromine at anode when powered', () => {
  const pbbr2 = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'pbbr2-molten')!;
  const result = evaluateElectrolysis(pbbr2, 'molten', true, 6);
  assert.equal(result.canConduct, true);
  assert.ok(result.currentAmps > 0);
  assert.equal(result.cathodeOutcome?.productName, 'Lead');
  assert.equal(result.anodeOutcome?.productName, 'Bromine');
  assert.equal(result.ionsPresent.length, 2);
});

test('aqueous sodium chloride includes water ions and produces H2, Cl2, and remaining NaOH', () => {
  const naclAq = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'nacl-aq')!;
  const result = evaluateElectrolysis(naclAq, 'aqueous', true, 6);
  assert.equal(result.ionsPresent.length, 4);
  assert.equal(result.cathodeOutcome?.productName, 'Hydrogen');
  assert.equal(result.anodeOutcome?.productName, 'Chlorine');
  assert.equal(result.remainingInSolution?.formula, 'NaOH(aq)');
});

test('AQA aqueous discharge rules match reactivity series and halide priority', () => {
  // NaCl(aq): Na > H -> Hydrogen; Cl is halide -> Chlorine
  assert.deepEqual(
    predictAqueousDischarge({
      metalName: 'Sodium',
      isMetalMoreReactiveThanHydrogen: true,
      anionName: 'Chloride',
      isAnionHalide: true,
      halogenName: 'Chlorine',
    }),
    { cathodeProduct: 'Hydrogen', anodeProduct: 'Chlorine' }
  );

  // CuSO4(aq): Cu < H -> Copper; SO4 not halide -> Oxygen
  assert.deepEqual(
    predictAqueousDischarge({
      metalName: 'Copper',
      isMetalMoreReactiveThanHydrogen: false,
      anionName: 'Sulfate',
      isAnionHalide: false,
    }),
    { cathodeProduct: 'Copper', anodeProduct: 'Oxygen' }
  );
});

test('product prediction grader validates both molten and aqueous challenges accurately', () => {
  const brine = PRODUCT_CHALLENGES.find((c) => c.id === 'pred-nacl-aq')!;
  const wrong = gradeProductPrediction(brine, {
    cathode: 'Sodium (Na)',
    anode: 'Chlorine (Cl2)',
    remaining: 'Sodium hydroxide (NaOH)',
  });
  assert.equal(wrong.allCorrect, false);
  assert.equal(wrong.cathodeCorrect, false);
  assert.equal(wrong.anodeCorrect, true);

  const right = gradeProductPrediction(brine, {
    cathode: 'Hydrogen (H2)',
    anode: 'Chlorine (Cl2)',
    remaining: 'Sodium hydroxide (NaOH)',
  });
  assert.equal(right.allCorrect, true);
});

test('half-equation gap grader validates AQA Higher Tier hydroxide equation', () => {
  const ohEq = HALF_EQUATION_CHALLENGES.find((c) => c.id === 'he-oh-anode')!;
  const partial = gradeHalfEquation(ohEq, { g1: '4OH^-', g2: 'H2O', g3: '4e^-' });
  assert.equal(partial.isComplete, true);
  assert.equal(partial.allCorrect, false);
  assert.equal(partial.perGap.g1, true);
  assert.equal(partial.perGap.g2, false);

  const perfect = gradeHalfEquation(ohEq, { g1: '4OH^-', g2: '2H2O', g3: '4e^-' });
  assert.equal(perfect.allCorrect, true);
});

test('cell anatomy label quiz grader counts exact matches across all 8 parts', () => {
  const map: Record<string, string> = {};
  for (const part of CELL_ANATOMY_PARTS) {
    map[part.id] = part.id;
  }
  const allRight = gradeCellLabels(CELL_ANATOMY_PARTS, map);
  assert.equal(allRight.total, 8);
  assert.equal(allRight.correctCount, 8);
  assert.equal(allRight.allCorrect, true);

  map.anode = 'cathode';
  const oneWrong = gradeCellLabels(CELL_ANATOMY_PARTS, map);
  assert.equal(oneWrong.correctCount, 7);
  assert.equal(oneWrong.allCorrect, false);
});

test('aluminium oxide in cryolite lowers melting point from 2072 C to 950 C and wears carbon anodes', () => {
  const initial = createInitialAluminiumState();
  const pureEval = evaluateFurnaceState(initial);
  assert.equal(pureEval.meltingPointC, PURE_ALUMINA_MP_C);
  assert.equal(pureEval.isMolten, false);
  assert.equal(pureEval.isConducting, false);

  // Add cryolite at 950 C and power on
  const withCryolite = { ...initial, hasCryolite: true, isPowerOn: true };
  const cryoEval = evaluateFurnaceState(withCryolite);
  assert.equal(cryoEval.meltingPointC, CRYOLITE_MIXTURE_MP_C);
  assert.equal(cryoEval.isMolten, true);
  assert.equal(cryoEval.isConducting, true);
  assert.ok(cryoEval.relativeEnergyCostPercent < 55);

  // Step simulation until anodes wear down
  let running = withCryolite;
  for (let i = 0; i < 10; i++) {
    running = stepAluminiumCell(running, 1);
  }
  assert.equal(running.anodeMassPercent, MIN_ANODE_MASS_PERCENT);
  assert.ok(running.co2ProducedKg > 0);
  assert.ok(running.alProducedKg > 0);
  assert.equal(evaluateFurnaceState(running).anodeNeedsReplacement, true);

  // Replacing anodes restores 100% mass
  const replaced = replaceCarbonAnodes(running);
  assert.equal(replaced.anodeMassPercent, 100);
});
