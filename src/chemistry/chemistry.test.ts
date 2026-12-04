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

import {
  formatGasRiseLabel,
  getAluminiumElectrodeMechanism,
  getElectrodeMechanism,
} from './microscope';

test('microscope mechanism models diatomic gas pairing and spectator ions for NaCl(aq)', () => {
  const brine = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'nacl-aq')!;
  const cathode = getElectrodeMechanism(brine, 'cathode');
  assert.equal(cathode.kind, 'cathode-hydrogen');
  assert.equal(cathode.gasRisingLabel, 'Hydrogen gas (H₂)');
  assert.equal(cathode.reactingIonCount, 2);
  assert.equal(cathode.electronsTransferred, 2);
  assert.equal(cathode.spectatorIonSymbol, 'Na⁺');
  assert.equal(cathode.steps.length, 3);

  const anode = getElectrodeMechanism(brine, 'anode');
  assert.equal(anode.kind, 'anode-halide');
  assert.equal(anode.gasRisingLabel, 'Chlorine gas (Cl₂)');
  assert.equal(anode.reactingIonSymbol, 'Cl⁻');
  assert.equal(anode.spectatorIonSymbol, 'OH⁻');
});

test('microscope mechanism models 4OH- oxidation to O2 + 2H2O and Cu2+ metal plating for CuSO4(aq)', () => {
  const cuso4 = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'cuso4-aq')!;
  const cathode = getElectrodeMechanism(cuso4, 'cathode');
  assert.equal(cathode.kind, 'cathode-metal');
  assert.equal(cathode.isGas, false);
  assert.equal(cathode.electronsTransferred, 2);
  assert.equal(cathode.spectatorIonSymbol, 'H⁺');

  const anode = getElectrodeMechanism(cuso4, 'anode');
  assert.equal(anode.kind, 'anode-hydroxide');
  assert.equal(anode.gasRisingLabel, 'Oxygen gas (O₂)');
  assert.equal(anode.reactingIonCount, 4);
  assert.equal(anode.electronsTransferred, 4);
  assert.equal(anode.spectatorIonSymbol, 'SO₄²⁻');
});

test('aluminium anode zoom models O2 formation and carbon burn-away to CO2', () => {
  const alAnode = getAluminiumElectrodeMechanism('anode');
  assert.equal(alAnode.kind, 'aluminium-anode');
  assert.equal(alAnode.electronsTransferred, 4);
  assert.equal(alAnode.gasRisingLabel, 'Carbon dioxide gas (CO₂)');
  assert.equal(alAnode.secondaryReaction, 'C(s) + O2(g) -> CO2(g)');
  assert.equal(formatGasRiseLabel('Bromine', 'Br2(g)'), 'Bromine vapour (Br₂)');
});

import {
  computeSolutionOpacity,
  createInitialDepositionState,
  stepLabDeposition,
} from './electrolytes';

test('metal deposition builds up proportionally to current and pauses when power is off', () => {
  const cuso4 = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'cuso4-aq')!;
  const offSim = evaluateElectrolysis(cuso4, 'aqueous', false, 6);
  const lowSim = evaluateElectrolysis(cuso4, 'aqueous', true, 4);
  const highSim = evaluateElectrolysis(cuso4, 'aqueous', true, 12);

  const initial = createInitialDepositionState();
  // Power off -> no deposition
  const stayedZero = stepLabDeposition(initial, offSim, cuso4, 1);
  assert.equal(stayedZero.depositProgress, 0);
  assert.equal(stayedZero.depositedMassGrams, 0);

  // Higher voltage/current deposits faster
  const afterLow = stepLabDeposition(initial, lowSim, cuso4, 1);
  const afterHigh = stepLabDeposition(initial, highSim, cuso4, 1);
  assert.ok(afterLow.depositProgress > 0);
  assert.ok(afterHigh.depositProgress > afterLow.depositProgress);
  assert.ok(afterHigh.depositedMassGrams > afterLow.depositedMassGrams);

  // Caps cleanly at 100%
  const maxed = stepLabDeposition(afterHigh, highSim, cuso4, 60);
  assert.equal(maxed.depositProgress, 100);
  assert.equal(maxed.depositedMassGrams, 1.6);
});

test('blue Cu2+(aq) solution visibly fades as copper plates onto the cathode', () => {
  const cuso4 = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === 'cuso4-aq')!;
  const startOpacity = computeSolutionOpacity(cuso4, 0);
  const endOpacity = computeSolutionOpacity(cuso4, 100);
  assert.equal(startOpacity, cuso4.solutionTintOpacity);
  assert.ok(endOpacity < startOpacity * 0.4);
});


