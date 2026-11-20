import type {
  CellAnatomyPart,
  HalfEquationChallenge,
  ProductPredictionChallenge,
} from './types';

export const PRODUCT_CHALLENGES: ProductPredictionChallenge[] = [
  {
    id: 'pred-pbbr2-l',
    experimentId: 'pbbr2-molten',
    promptTitle: 'Molten Lead(II) bromide',
    formula: 'PbBr2(l)',
    mode: 'molten',
    ionsHint: ['Pb^2+', 'Br^-'],
    correctCathode: 'Lead (Pb)',
    correctAnode: 'Bromine (Br2)',
    cathodeOptions: ['Lead (Pb)', 'Hydrogen (H2)', 'Bromine (Br2)', 'Oxygen (O2)'],
    anodeOptions: ['Bromine (Br2)', 'Oxygen (O2)', 'Lead (Pb)', 'Hydrogen (H2)'],
    cathodeReasoning:
      'It is molten (no water), so Pb²⁺ is the only positive ion present and is reduced to lead at the negative cathode.',
    anodeReasoning:
      'Br⁻ is the only negative ion present in the melt, so bromide ions are oxidised to orange-brown bromine vapour at the anode.',
  },
  {
    id: 'pred-nacl-aq',
    experimentId: 'nacl-aq',
    promptTitle: 'Aqueous Sodium chloride (Brine)',
    formula: 'NaCl(aq)',
    mode: 'aqueous',
    ionsHint: ['Na^+', 'Cl^-', 'H^+', 'OH^-'],
    correctCathode: 'Hydrogen (H2)',
    correctAnode: 'Chlorine (Cl2)',
    correctRemaining: 'Sodium hydroxide (NaOH)',
    cathodeOptions: ['Sodium (Na)', 'Hydrogen (H2)', 'Chlorine (Cl2)', 'Oxygen (O2)'],
    anodeOptions: ['Chlorine (Cl2)', 'Oxygen (O2)', 'Hydrogen (H2)', 'Sodium (Na)'],
    remainingOptions: [
      'Sodium hydroxide (NaOH)',
      'Hydrochloric acid (HCl)',
      'Pure water (H2O)',
      'Sodium sulfate (Na2SO4)',
    ],
    cathodeReasoning:
      'Sodium is MORE reactive than hydrogen, so H⁺ ions from water are discharged instead of Na⁺, forming hydrogen gas.',
    anodeReasoning:
      'Cl⁻ is a Group 7 halide ion, so halide ions are oxidised ahead of OH⁻ to produce chlorine gas.',
    remainingReasoning:
      'Na⁺ and OH⁻ ions are left behind in solution, forming alkaline sodium hydroxide (NaOH).',
  },
  {
    id: 'pred-cuso4-aq',
    experimentId: 'cuso4-aq',
    promptTitle: 'Aqueous Copper(II) sulfate',
    formula: 'CuSO4(aq)',
    mode: 'aqueous',
    ionsHint: ['Cu^2+', 'SO4^2-', 'H^+', 'OH^-'],
    correctCathode: 'Copper (Cu)',
    correctAnode: 'Oxygen (O2)',
    correctRemaining: 'Sulfuric acid (H2SO4)',
    cathodeOptions: ['Copper (Cu)', 'Hydrogen (H2)', 'Sulfur (S)', 'Oxygen (O2)'],
    anodeOptions: ['Oxygen (O2)', 'Sulfur dioxide (SO2)', 'Hydrogen (H2)', 'Copper (Cu)'],
    remainingOptions: [
      'Sulfuric acid (H2SO4)',
      'Copper hydroxide (Cu(OH)2)',
      'Pure water (H2O)',
      'Sodium hydroxide (NaOH)',
    ],
    cathodeReasoning:
      'Copper is LESS reactive than hydrogen, so Cu²⁺ ions gain electrons at the cathode to coat it in solid copper.',
    anodeReasoning:
      'Sulfate (SO₄²⁻) is NOT a halide ion, so OH⁻ ions from water are oxidised to produce oxygen gas and water.',
    remainingReasoning:
      'H⁺ and SO₄²⁻ ions remain in solution, creating dilute sulfuric acid as the blue copper colour fades.',
  },
  {
    id: 'pred-cucl2-aq',
    experimentId: 'cucl2-aq',
    promptTitle: 'Aqueous Copper(II) chloride',
    formula: 'CuCl2(aq)',
    mode: 'aqueous',
    ionsHint: ['Cu^2+', 'Cl^-', 'H^+', 'OH^-'],
    correctCathode: 'Copper (Cu)',
    correctAnode: 'Chlorine (Cl2)',
    correctRemaining: 'Water (H2O)',
    cathodeOptions: ['Copper (Cu)', 'Hydrogen (H2)', 'Chlorine (Cl2)', 'Oxygen (O2)'],
    anodeOptions: ['Chlorine (Cl2)', 'Oxygen (O2)', 'Hydrogen (H2)', 'Copper (Cu)'],
    remainingOptions: [
      'Water (H2O)',
      'Hydrochloric acid (HCl)',
      'Copper hydroxide (Cu(OH)2)',
      'Sodium chloride (NaCl)',
    ],
    cathodeReasoning:
      'Copper is less reactive than hydrogen, so Cu²⁺ ions are reduced to copper metal at the cathode.',
    anodeReasoning:
      'Chloride (Cl⁻) is a halide ion, so it is oxidised to chlorine gas at the anode.',
    remainingReasoning:
      'Both Cu²⁺ and Cl⁻ are discharged from the solution, leaving H⁺ and OH⁻ (water) behind.',
  },
  {
    id: 'pred-na2so4-aq',
    experimentId: 'na2so4-aq',
    promptTitle: 'Aqueous Sodium sulfate',
    formula: 'Na2SO4(aq)',
    mode: 'aqueous',
    ionsHint: ['Na^+', 'SO4^2-', 'H^+', 'OH^-'],
    correctCathode: 'Hydrogen (H2)',
    correctAnode: 'Oxygen (O2)',
    correctRemaining: 'Sodium sulfate (Na2SO4)',
    cathodeOptions: ['Sodium (Na)', 'Hydrogen (H2)', 'Oxygen (O2)', 'Sulfur (S)'],
    anodeOptions: ['Oxygen (O2)', 'Sulfur (S)', 'Hydrogen (H2)', 'Chlorine (Cl2)'],
    remainingOptions: [
      'Sodium sulfate (Na2SO4)',
      'Sodium hydroxide (NaOH)',
      'Sulfuric acid (H2SO4)',
      'Hydrogen peroxide (H2O2)',
    ],
    cathodeReasoning:
      'Sodium is more reactive than hydrogen, so H⁺ from water is discharged to produce hydrogen gas.',
    anodeReasoning:
      'Sulfate is not a halide ion, so OH⁻ from water is oxidised to oxygen gas.',
    remainingReasoning:
      'Neither Na⁺ nor SO₄²⁻ is discharged; water is electrolysed so the sodium sulfate solution simply becomes more concentrated.',
  },
  {
    id: 'pred-nacl-l',
    experimentId: 'nacl-molten',
    promptTitle: 'Molten Sodium chloride',
    formula: 'NaCl(l)',
    mode: 'molten',
    ionsHint: ['Na^+', 'Cl^-'],
    correctCathode: 'Sodium (Na)',
    correctAnode: 'Chlorine (Cl2)',
    cathodeOptions: ['Sodium (Na)', 'Hydrogen (H2)', 'Chlorine (Cl2)', 'Oxygen (O2)'],
    anodeOptions: ['Chlorine (Cl2)', 'Oxygen (O2)', 'Sodium (Na)', 'Hydrogen (H2)'],
    cathodeReasoning:
      'Watch the state symbol (l)! Because it is molten with no water present, Na⁺ ions are reduced directly to molten sodium.',
    anodeReasoning:
      'Chloride ions (Cl⁻) are oxidised at the positive anode to form pale green chlorine gas.',
  },
  {
    id: 'pred-al2o3-l',
    experimentId: 'al2o3-cryolite',
    promptTitle: 'Molten Aluminium oxide in Cryolite',
    formula: 'Al2O3(l)',
    mode: 'molten',
    ionsHint: ['Al^3+', 'O^2-'],
    correctCathode: 'Aluminium (Al)',
    correctAnode: 'Oxygen (O2)',
    cathodeOptions: ['Aluminium (Al)', 'Hydrogen (H2)', 'Sodium (Na)', 'Oxygen (O2)'],
    anodeOptions: ['Oxygen (O2)', 'Fluorine (F2)', 'Aluminium (Al)', 'Hydrogen (H2)'],
    cathodeReasoning:
      'Al³⁺ ions migrate to the carbon-lined negative cathode and each gains 3 electrons to form molten aluminium.',
    anodeReasoning:
      'O²⁻ ions migrate to the positive carbon anodes and lose electrons to form oxygen gas (which then reacts with the hot carbon anodes to make CO₂).',
  },
  {
    id: 'pred-agno3-aq',
    experimentId: 'agno3-aq',
    promptTitle: 'Aqueous Silver nitrate',
    formula: 'AgNO3(aq)',
    mode: 'aqueous',
    ionsHint: ['Ag^+', 'NO3^-', 'H^+', 'OH^-'],
    correctCathode: 'Silver (Ag)',
    correctAnode: 'Oxygen (O2)',
    correctRemaining: 'Nitric acid (HNO3)',
    cathodeOptions: ['Silver (Ag)', 'Hydrogen (H2)', 'Nitrogen (N2)', 'Oxygen (O2)'],
    anodeOptions: ['Oxygen (O2)', 'Nitrogen dioxide (NO2)', 'Silver (Ag)', 'Hydrogen (H2)'],
    remainingOptions: [
      'Nitric acid (HNO3)',
      'Silver hydroxide (AgOH)',
      'Pure water (H2O)',
      'Ammonia (NH3)',
    ],
    cathodeReasoning:
      'Silver is below hydrogen in the reactivity series, so Ag⁺ ions are reduced to solid silver at the cathode.',
    anodeReasoning:
      'Nitrate (NO₃⁻) is not a halide ion, so hydroxide ions (OH⁻) from water are oxidised to oxygen gas.',
    remainingReasoning:
      'H⁺ and NO₃⁻ ions remain behind, forming dilute nitric acid (HNO₃).',
  },
];

export const HALF_EQUATION_CHALLENGES: HalfEquationChallenge[] = [
  {
    id: 'he-h2-cathode',
    title: 'Hydrogen formation at the Cathode',
    context: 'Aqueous solutions of reactive metals (e.g. NaCl(aq), Na₂SO₄(aq))',
    electrode: 'Cathode (−)',
    process: 'Reduction',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: '2H^+' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g2', correctAnswer: '2e^-' },
      { type: 'text', value: ' -> ' },
      { type: 'text', value: 'H2' },
    ],
    tokenBank: ['2H^+', 'H^+', '2e^-', 'e^-', '4e^-', '2OH^-'],
    fullEquation: '2H^+ + 2e^- -> H2',
    hint: 'Hydrogen gas is diatomic (H₂), so you need two H⁺ ions and two electrons to balance both atoms and charge.',
    explanation:
      'Two H⁺ ions each gain 1 electron (Reduction — OIL RIG) to combine into a neutral H₂ molecule.',
  },
  {
    id: 'he-cl2-anode',
    title: 'Chlorine formation at the Anode',
    context: 'Molten or aqueous chlorides (e.g. NaCl, CuCl₂)',
    electrode: 'Anode (+)',
    process: 'Oxidation',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: '2Cl^-' },
      { type: 'text', value: ' -> ' },
      { type: 'text', value: 'Cl2' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g2', correctAnswer: '2e^-' },
    ],
    tokenBank: ['2Cl^-', 'Cl^-', '2e^-', 'e^-', '4e^-', 'Cl2'],
    fullEquation: '2Cl^- -> Cl2 + 2e^-',
    hint: 'Chlorine gas is Cl₂, requiring two Cl⁻ ions on the left and two electrons released on the right.',
    explanation:
      'Each chloride ion loses 1 electron (Oxidation) to form neutral chlorine atoms which pair up as Cl₂.',
  },
  {
    id: 'he-cu-cathode',
    title: 'Copper plating at the Cathode',
    context: 'Aqueous CuCl₂(aq) or CuSO₄(aq)',
    electrode: 'Cathode (−)',
    process: 'Reduction',
    segments: [
      { type: 'text', value: 'Cu^2+' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g1', correctAnswer: '2e^-' },
      { type: 'text', value: ' -> ' },
      { type: 'gap', gapId: 'g2', correctAnswer: 'Cu' },
    ],
    tokenBank: ['2e^-', 'e^-', '3e^-', 'Cu', 'Cu2', 'Cu^+'],
    fullEquation: 'Cu^2+ + 2e^- -> Cu',
    hint: 'A copper(II) ion has a 2+ charge, so it needs 2 electrons to become a single neutral copper atom.',
    explanation:
      'Each Cu²⁺ ion gains 2 electrons (Reduction) to deposit as solid pink-brown copper metal.',
  },
  {
    id: 'he-oh-anode',
    title: 'Oxygen from Hydroxide ions (AQA Higher Tier)',
    context: 'Aqueous sulfates & nitrates (e.g. CuSO₄(aq), Na₂SO₄(aq))',
    electrode: 'Anode (+)',
    process: 'Oxidation',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: '4OH^-' },
      { type: 'text', value: ' -> ' },
      { type: 'text', value: 'O2' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g2', correctAnswer: '2H2O' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g3', correctAnswer: '4e^-' },
    ],
    tokenBank: ['4OH^-', '2OH^-', '2H2O', 'H2O', '4e^-', '2e^-'],
    fullEquation: '4OH^- -> O2 + 2H2O + 4e^-',
    hint: 'Balance O and H atoms first: 4 OH⁻ gives 4 H atoms (2 H₂O) and 4 O atoms (O₂ + 2 H₂O), releasing 4 electrons.',
    explanation:
      'Four hydroxide ions lose 4 electrons in total (Oxidation) to form 1 oxygen molecule and 2 water molecules.',
  },
  {
    id: 'he-al-cathode',
    title: 'Aluminium extraction at the Cathode',
    context: 'Molten Al₂O₃ dissolved in cryolite',
    electrode: 'Cathode (−)',
    process: 'Reduction',
    segments: [
      { type: 'text', value: 'Al^3+' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g1', correctAnswer: '3e^-' },
      { type: 'text', value: ' -> ' },
      { type: 'gap', gapId: 'g2', correctAnswer: 'Al' },
    ],
    tokenBank: ['3e^-', '2e^-', 'e^-', 'Al', 'Al2', 'Al^2+'],
    fullEquation: 'Al^3+ + 3e^- -> Al',
    hint: 'Aluminium is in Group 3 so its ion is Al³⁺; match the number of electrons to cancel the +3 charge.',
    explanation:
      'Each aluminium ion gains 3 electrons (Reduction) at the carbon-lined steel tank cathode to form molten aluminium.',
  },
  {
    id: 'he-o2-anode',
    title: 'Oxygen formation from Oxide ions',
    context: 'Molten Al₂O₃ in the Hall-Héroult cell',
    electrode: 'Anode (+)',
    process: 'Oxidation',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: '2O^2-' },
      { type: 'text', value: ' -> ' },
      { type: 'gap', gapId: 'g2', correctAnswer: 'O2' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g3', correctAnswer: '4e^-' },
    ],
    tokenBank: ['2O^2-', 'O^2-', 'O2', '2O', '4e^-', '2e^-'],
    fullEquation: '2O^2- -> O2 + 4e^-',
    hint: 'Each oxide ion has a 2− charge, and oxygen gas is O₂ (2 atoms), so total charge on the left is 4−.',
    explanation:
      'Two O²⁻ ions lose 4 electrons altogether (Oxidation) to form an O₂ molecule, which then burns the carbon anode into CO₂.',
  },
  {
    id: 'he-br2-anode',
    title: 'Bromine formation at the Anode',
    context: 'Molten PbBr₂(l) or aqueous KBr(aq)',
    electrode: 'Anode (+)',
    process: 'Oxidation',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: '2Br^-' },
      { type: 'text', value: ' -> ' },
      { type: 'gap', gapId: 'g2', correctAnswer: 'Br2' },
      { type: 'text', value: ' + ' },
      { type: 'text', value: '2e^-' },
    ],
    tokenBank: ['2Br^-', 'Br^-', 'Br2', '2Br', 'Br^2-', '4Br^-'],
    fullEquation: '2Br^- -> Br2 + 2e^-',
    hint: 'Two bromide ions lose 2 electrons to form one diatomic bromine molecule (Br₂).',
    explanation:
      'Bromide ions are oxidised at the positive anode by losing electrons to form orange-brown bromine.',
  },
  {
    id: 'he-pb-cathode',
    title: 'Lead formation at the Cathode',
    context: 'Molten Lead(II) bromide, PbBr₂(l)',
    electrode: 'Cathode (−)',
    process: 'Reduction',
    segments: [
      { type: 'gap', gapId: 'g1', correctAnswer: 'Pb^2+' },
      { type: 'text', value: ' + ' },
      { type: 'gap', gapId: 'g2', correctAnswer: '2e^-' },
      { type: 'text', value: ' -> ' },
      { type: 'text', value: 'Pb' },
    ],
    tokenBank: ['Pb^2+', 'Pb^+', '2e^-', 'e^-', '4e^-', 'Pb2'],
    fullEquation: 'Pb^2+ + 2e^- -> Pb',
    hint: 'Lead(II) means the lead ion has a 2+ charge, so it gains 2 electrons.',
    explanation:
      'Lead(II) ions migrate to the negative cathode and are reduced to silvery molten lead.',
  },
];

export interface ProductGradeResult {
  isComplete: boolean;
  cathodeCorrect: boolean;
  anodeCorrect: boolean;
  remainingCorrect: boolean;
  allCorrect: boolean;
}

export function gradeProductPrediction(
  challenge: ProductPredictionChallenge,
  selection: { cathode: string; anode: string; remaining?: string }
): ProductGradeResult {
  const needsRemaining = Boolean(challenge.correctRemaining);
  const isComplete =
    Boolean(selection.cathode) &&
    Boolean(selection.anode) &&
    (!needsRemaining || Boolean(selection.remaining));

  const cathodeCorrect = selection.cathode === challenge.correctCathode;
  const anodeCorrect = selection.anode === challenge.correctAnode;
  const remainingCorrect = needsRemaining
    ? selection.remaining === challenge.correctRemaining
    : true;

  return {
    isComplete,
    cathodeCorrect,
    anodeCorrect,
    remainingCorrect,
    allCorrect: isComplete && cathodeCorrect && anodeCorrect && remainingCorrect,
  };
}

export interface HalfEquationGradeResult {
  isComplete: boolean;
  perGap: Record<string, boolean>;
  allCorrect: boolean;
}

export function gradeHalfEquation(
  challenge: HalfEquationChallenge,
  answers: Record<string, string>
): HalfEquationGradeResult {
  const gapSegments = challenge.segments.filter((s) => s.type === 'gap' && s.gapId);
  const perGap: Record<string, boolean> = {};
  let isComplete = true;
  let allCorrect = true;

  for (const seg of gapSegments) {
    const id = seg.gapId!;
    const given = (answers[id] ?? '').trim();
    if (!given) {
      isComplete = false;
      perGap[id] = false;
      allCorrect = false;
    } else {
      const ok = given === seg.correctAnswer;
      perGap[id] = ok;
      if (!ok) allCorrect = false;
    }
  }

  return { isComplete, perGap, allCorrect };
}

export interface CellLabelsGradeResult {
  total: number;
  correctCount: number;
  answeredCount: number;
  perPin: Record<string, boolean>;
  allCorrect: boolean;
}

export function gradeCellLabels(
  parts: CellAnatomyPart[],
  selectedByPartId: Record<string, string>
): CellLabelsGradeResult {
  const perPin: Record<string, boolean> = {};
  let correctCount = 0;
  let answeredCount = 0;

  for (const part of parts) {
    const chosen = selectedByPartId[part.id];
    if (chosen) answeredCount++;
    const isRight = chosen === part.id;
    perPin[part.id] = isRight;
    if (isRight) correctCount++;
  }

  return {
    total: parts.length,
    correctCount,
    answeredCount,
    perPin,
    allCorrect: correctCount === parts.length,
  };
}
