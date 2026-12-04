import type {
  CellAnatomyPart,
  ElectrolyteExperiment,
  IonSpec,
  LabSimulationResult,
  PhysicalState,
} from './types';

export const WATER_IONS: IonSpec[] = [
  { formula: 'H^+', name: 'Hydrogen ion', charge: 1, fromWater: true },
  { formula: 'OH^-', name: 'Hydroxide ion', charge: -1, fromWater: true },
];

export const REACTIVITY_SERIES = [
  { name: 'Potassium', symbol: 'K', position: 'above-h' as const },
  { name: 'Sodium', symbol: 'Na', position: 'above-h' as const },
  { name: 'Lithium', symbol: 'Li', position: 'above-h' as const },
  { name: 'Calcium', symbol: 'Ca', position: 'above-h' as const },
  { name: 'Magnesium', symbol: 'Mg', position: 'above-h' as const },
  { name: 'Aluminium', symbol: 'Al', position: 'above-h' as const },
  { name: 'Carbon (non-metal)', symbol: 'C', position: 'reference' as const },
  { name: 'Zinc', symbol: 'Zn', position: 'above-h' as const },
  { name: 'Iron', symbol: 'Fe', position: 'above-h' as const },
  { name: 'Hydrogen (reference)', symbol: 'H', position: 'hydrogen' as const },
  { name: 'Copper', symbol: 'Cu', position: 'below-h' as const },
  { name: 'Silver', symbol: 'Ag', position: 'below-h' as const },
  { name: 'Gold', symbol: 'Au', position: 'below-h' as const },
];

export const ELECTROLYTE_EXPERIMENTS: ElectrolyteExperiment[] = [
  // ===================== MOLTEN IONIC COMPOUNDS =====================
  {
    id: 'pbbr2-molten',
    name: 'Lead(II) bromide',
    formula: 'PbBr2(l)',
    mode: 'molten',
    meltingPointC: 373,
    solutionColor: '#FDE68A',
    solutionTintOpacity: 0.45,
    cation: { formula: 'Pb^2+', name: 'Lead(II) ion', charge: 2 },
    anion: { formula: 'Br^-', name: 'Bromide ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Lead',
      productFormula: 'Pb(l)',
      appearance: 'molten-metal',
      visualColor: '#64748B',
      observation: 'A bead of silvery molten lead pools beneath the negative cathode.',
      halfEquation: 'Pb^2+ + 2e^- -> Pb',
      process: 'Reduction',
      electronTransfer: 'Each Pb²⁺ ion gains 2 electrons.',
      explanation:
        'In a molten binary compound, only the metal cation (Pb²⁺) is present, so lead ions are reduced to molten lead metal.',
    },
    anode: {
      productName: 'Bromine',
      productFormula: 'Br2(g)',
      appearance: 'gas',
      visualColor: '#C2410C',
      observation: 'Dense orange-brown bromine vapour bubbles off the positive anode.',
      halfEquation: '2Br^- -> Br2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Br⁻ ions each lose 1 electron to form a Br₂ molecule.',
      explanation:
        'Bromide ions (Br⁻) are the only negative ions present in the melt and are oxidised at the anode to form bromine gas.',
    },
    overallEquation: 'PbBr2(l) -> Pb(l) + Br2(g)',
    examTip:
      'Lead(II) bromide is the classic GCSE molten electrolysis demonstration because it has a relatively low melting point (373 °C) achievable with a Bunsen burner in a fume cupboard.',
  },
  {
    id: 'nacl-molten',
    name: 'Sodium chloride',
    formula: 'NaCl(l)',
    mode: 'molten',
    meltingPointC: 801,
    solutionColor: '#E2E8F0',
    solutionTintOpacity: 0.45,
    cation: { formula: 'Na^+', name: 'Sodium ion', charge: 1 },
    anion: { formula: 'Cl^-', name: 'Chloride ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Sodium',
      productFormula: 'Na(l)',
      appearance: 'molten-metal',
      visualColor: '#94A3B8',
      observation: 'Silvery molten sodium metal forms at the negative cathode.',
      halfEquation: 'Na^+ + e^- -> Na',
      process: 'Reduction',
      electronTransfer: 'Each Na⁺ ion gains 1 electron.',
      explanation:
        'Because there is no water present in molten NaCl, sodium ions are the only cations available and are reduced to sodium metal.',
    },
    anode: {
      productName: 'Chlorine',
      productFormula: 'Cl2(g)',
      appearance: 'gas',
      visualColor: '#84CC16',
      observation: 'Pale yellow-green chlorine gas bubbles form at the positive anode.',
      halfEquation: '2Cl^- -> Cl2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Cl⁻ ions each lose 1 electron to form a Cl₂ molecule.',
      explanation:
        'Chloride ions migrate to the anode and lose electrons (oxidation) to form diatomic chlorine gas.',
      gasTest: {
        testName: 'Damp blue litmus paper',
        procedure: 'Hold damp blue litmus paper near the anode gas.',
        positiveResult: 'Litmus paper turns red briefly, then bleaches white (confirms Cl₂).',
      },
    },
    overallEquation: '2NaCl(l) -> 2Na(l) + Cl2(g)',
    examTip:
      'Compare molten NaCl (makes sodium at cathode) with aqueous NaCl (makes hydrogen at cathode). Always check the state symbol: (l) vs (aq)!',
  },
  {
    id: 'zncl2-molten',
    name: 'Zinc chloride',
    formula: 'ZnCl2(l)',
    mode: 'molten',
    meltingPointC: 290,
    solutionColor: '#E0F2FE',
    solutionTintOpacity: 0.42,
    cation: { formula: 'Zn^2+', name: 'Zinc ion', charge: 2 },
    anion: { formula: 'Cl^-', name: 'Chloride ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Zinc',
      productFormula: 'Zn(s)',
      appearance: 'metal-coat',
      visualColor: '#64748B',
      observation: 'A dull grey layer of zinc metal deposits onto the negative cathode.',
      halfEquation: 'Zn^2+ + 2e^- -> Zn',
      process: 'Reduction',
      electronTransfer: 'Each Zn²⁺ ion gains 2 electrons.',
      explanation:
        'In molten zinc chloride, Zn²⁺ is the only cation present so it gains two electrons at the cathode.',
    },
    anode: {
      productName: 'Chlorine',
      productFormula: 'Cl2(g)',
      appearance: 'gas',
      visualColor: '#84CC16',
      observation: 'Pale green chlorine gas evolves at the positive anode.',
      halfEquation: '2Cl^- -> Cl2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Cl⁻ ions lose 2 electrons in total.',
      explanation: 'Chloride ions are oxidised at the positive anode to form chlorine gas.',
      gasTest: {
        testName: 'Damp blue litmus paper',
        procedure: 'Hold damp blue litmus paper above the anode.',
        positiveResult: 'Bleaches white, confirming chlorine gas.',
      },
    },
    overallEquation: 'ZnCl2(l) -> Zn(s) + Cl2(g)',
    examTip:
      'Remember that halogen gases are diatomic (Cl₂, Br₂, I₂), so you always need 2 halide ions on the left of the anode half equation.',
  },
  {
    id: 'mgcl2-molten',
    name: 'Magnesium chloride',
    formula: 'MgCl2(l)',
    mode: 'molten',
    meltingPointC: 714,
    solutionColor: '#F1F5F9',
    solutionTintOpacity: 0.48,
    cation: { formula: 'Mg^2+', name: 'Magnesium ion', charge: 2 },
    anion: { formula: 'Cl^-', name: 'Chloride ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Magnesium',
      productFormula: 'Mg(l)',
      appearance: 'molten-metal',
      visualColor: '#94A3B8',
      observation: 'Silvery molten magnesium forms around the negative cathode.',
      halfEquation: 'Mg^2+ + 2e^- -> Mg',
      process: 'Reduction',
      electronTransfer: 'Each Mg²⁺ ion gains 2 electrons.',
      explanation:
        'Magnesium is too reactive to extract with carbon, so electrolysis of molten magnesium chloride is used.',
    },
    anode: {
      productName: 'Chlorine',
      productFormula: 'Cl2(g)',
      appearance: 'gas',
      visualColor: '#84CC16',
      observation: 'Pale yellow-green chlorine bubbles rise at the positive anode.',
      halfEquation: '2Cl^- -> Cl2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Cl⁻ ions each lose 1 electron.',
      explanation: 'Chloride ions are oxidised to chlorine gas at the anode.',
      gasTest: {
        testName: 'Damp blue litmus paper',
        procedure: 'Place damp blue litmus paper near the anode.',
        positiveResult: 'Litmus paper is bleached white.',
      },
    },
    overallEquation: 'MgCl2(l) -> Mg(l) + Cl2(g)',
    examTip:
      'Metals more reactive than carbon (K, Na, Li, Ca, Mg, Al) must be extracted by electrolysis of their molten compounds.',
  },
  {
    id: 'ki-molten',
    name: 'Potassium iodide',
    formula: 'KI(l)',
    mode: 'molten',
    meltingPointC: 681,
    solutionColor: '#FEF3C7',
    solutionTintOpacity: 0.42,
    cation: { formula: 'K^+', name: 'Potassium ion', charge: 1 },
    anion: { formula: 'I^-', name: 'Iodide ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Potassium',
      productFormula: 'K(l)',
      appearance: 'molten-metal',
      visualColor: '#CBD5E1',
      observation: 'Molten silvery potassium collects at the negative cathode.',
      halfEquation: 'K^+ + e^- -> K',
      process: 'Reduction',
      electronTransfer: 'Each K⁺ ion gains 1 electron.',
      explanation: 'With no water present, potassium ions are discharged directly at the cathode.',
    },
    anode: {
      productName: 'Iodine',
      productFormula: 'I2(g)',
      appearance: 'gas',
      visualColor: '#7E22CE',
      observation: 'Purple iodine vapour rises from the hot positive anode.',
      halfEquation: '2I^- -> I2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two I⁻ ions lose 2 electrons to form I₂.',
      explanation: 'Iodide ions are oxidised to purple iodine vapour at the high melt temperature.',
    },
    overallEquation: '2KI(l) -> 2K(l) + I2(g)',
    examTip: 'Group 1 ions carry a +1 charge, so they only need 1 electron (e⁻) per ion in the cathode half equation.',
  },

  // ===================== AQUEOUS SOLUTIONS =====================
  {
    id: 'cucl2-aq',
    name: 'Copper(II) chloride',
    formula: 'CuCl2(aq)',
    mode: 'aqueous',
    aqaRequiredPractical: true,
    solutionColor: '#0EA5E9',
    solutionTintOpacity: 0.34,
    cation: { formula: 'Cu^2+', name: 'Copper(II) ion', charge: 2 },
    anion: { formula: 'Cl^-', name: 'Chloride ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: false,
    isAnionHalide: true,
    cathode: {
      productName: 'Copper',
      productFormula: 'Cu(s)',
      appearance: 'metal-coat',
      visualColor: '#B45309',
      observation: 'A pink-brown layer of solid copper coats the negative cathode.',
      halfEquation: 'Cu^2+ + 2e^- -> Cu',
      process: 'Reduction',
      electronTransfer: 'Each Cu²⁺ ion gains 2 electrons.',
      explanation:
        'Copper is LESS reactive than hydrogen, so Cu²⁺ ions are discharged at the cathode instead of H⁺ ions.',
    },
    anode: {
      productName: 'Chlorine',
      productFormula: 'Cl2(g)',
      appearance: 'gas',
      visualColor: '#84CC16',
      observation: 'Bubbles of pale green, sharp-smelling chlorine gas form at the anode.',
      halfEquation: '2Cl^- -> Cl2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Cl⁻ ions each lose 1 electron.',
      explanation:
        'Chloride (Cl⁻) is a halide ion (Group 7), so it is discharged at the anode ahead of OH⁻ ions.',
      gasTest: {
        testName: 'Damp blue litmus paper',
        procedure: 'Hold damp blue litmus paper just above the positive anode.',
        positiveResult: 'Damp blue litmus paper bleaches white (confirms chlorine gas).',
      },
    },
    remainingInSolution: {
      name: 'Water (fading blue colour)',
      formula: 'H2O(l)',
      phNote: 'H⁺ and OH⁻ remain as neutral water while blue Cu²⁺ ions are gradually removed.',
    },
    overallEquation: 'CuCl2(aq) -> Cu(s) + Cl2(g)',
    examTip:
      'AQA Required Practical 3 favourite: you see a red-brown copper solid on the cathode and chlorine gas bleaching damp blue litmus at the anode.',
  },
  {
    id: 'nacl-aq',
    name: 'Sodium chloride (Brine)',
    formula: 'NaCl(aq)',
    mode: 'aqueous',
    aqaRequiredPractical: true,
    solutionColor: '#E0F2FE',
    solutionTintOpacity: 0.25,
    cation: { formula: 'Na^+', name: 'Sodium ion', charge: 1 },
    anion: { formula: 'Cl^-', name: 'Chloride ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Hydrogen',
      productFormula: 'H2(g)',
      appearance: 'gas',
      visualColor: '#38BDF8',
      observation: 'Rapid streams of colourless hydrogen gas bubbles form at the cathode.',
      halfEquation: '2H^+ + 2e^- -> H2',
      process: 'Reduction',
      electronTransfer: 'Two H⁺ ions each gain 1 electron to form H₂.',
      explanation:
        'Sodium is MORE reactive than hydrogen, so H⁺ ions from water are discharged at the cathode to make hydrogen gas.',
      gasTest: {
        testName: 'Burning splint test',
        procedure: 'Collect cathode gas in an inverted test tube and apply a lit splint.',
        positiveResult: 'Burns with a squeaky pop (confirms hydrogen gas).',
      },
    },
    anode: {
      productName: 'Chlorine',
      productFormula: 'Cl2(g)',
      appearance: 'gas',
      visualColor: '#84CC16',
      observation: 'Pale yellow-green chlorine gas bubbles evolve at the positive anode.',
      halfEquation: '2Cl^- -> Cl2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Cl⁻ ions each lose 1 electron to form Cl₂.',
      explanation:
        'Cl⁻ is a halide ion, so halide discharge takes priority over hydroxide (OH⁻) ions.',
      gasTest: {
        testName: 'Damp blue litmus paper',
        procedure: 'Hold damp blue litmus paper at the mouth of the anode tube.',
        positiveResult: 'Turns red then bleaches white (confirms chlorine gas).',
      },
    },
    remainingInSolution: {
      name: 'Sodium hydroxide',
      formula: 'NaOH(aq)',
      phNote: 'Na⁺ and OH⁻ remain in solution, turning universal indicator purple (alkaline, pH ~13).',
    },
    overallEquation: '2NaCl(aq) + 2H2O(l) -> H2(g) + Cl2(g) + 2NaOH(aq)',
    examTip:
      'AQA loves asking what happens to the pH of the remaining solution: Na⁺ and OH⁻ are left behind, forming alkaline sodium hydroxide!',
  },
  {
    id: 'cuso4-aq',
    name: 'Copper(II) sulfate',
    formula: 'CuSO4(aq)',
    mode: 'aqueous',
    aqaRequiredPractical: true,
    solutionColor: '#0284C7',
    solutionTintOpacity: 0.4,
    cation: { formula: 'Cu^2+', name: 'Copper(II) ion', charge: 2 },
    anion: { formula: 'SO4^2-', name: 'Sulfate ion', charge: -2 },
    isMetalMoreReactiveThanHydrogen: false,
    isAnionHalide: false,
    cathode: {
      productName: 'Copper',
      productFormula: 'Cu(s)',
      appearance: 'metal-coat',
      visualColor: '#B45309',
      observation: 'Red-brown solid copper deposits onto the negative graphite cathode.',
      halfEquation: 'Cu^2+ + 2e^- -> Cu',
      process: 'Reduction',
      electronTransfer: 'Each Cu²⁺ ion gains 2 electrons.',
      explanation:
        'Copper is LESS reactive than hydrogen, so Cu²⁺ ions are preferentially reduced to copper metal.',
    },
    anode: {
      productName: 'Oxygen',
      productFormula: 'O2(g)',
      appearance: 'gas',
      visualColor: '#60A5FA',
      observation: 'Colourless bubbles of oxygen gas rise steadily from the positive anode.',
      halfEquation: '4OH^- -> O2 + 2H2O + 4e^-',
      process: 'Oxidation',
      electronTransfer: 'Four OH⁻ ions lose 4 electrons to produce O₂ and 2H₂O.',
      explanation:
        'Sulfate (SO₄²⁻) is NOT a halide ion, so hydroxide ions (OH⁻) from water are oxidised to oxygen gas and water.',
      gasTest: {
        testName: 'Glowing splint test',
        procedure: 'Insert a glowing wooden splint into the collected anode gas.',
        positiveResult: 'The glowing splint relights (confirms oxygen gas).',
      },
    },
    remainingInSolution: {
      name: 'Sulfuric acid',
      formula: 'H2SO4(aq)',
      phNote: 'H⁺ and SO₄²⁻ ions remain in solution, making it acidic while the blue colour fades.',
    },
    overallEquation: '2CuSO4(aq) + 2H2O(l) -> 2Cu(s) + O2(g) + 2H2SO4(aq)',
    examTip:
      'Learn the Higher Tier oxygen half equation by heart: 4OH⁻ → O₂ + 2H₂O + 4e⁻ (or 4OH⁻ − 4e⁻ → O₂ + 2H₂O).',
  },
  {
    id: 'na2so4-aq',
    name: 'Sodium sulfate',
    formula: 'Na2SO4(aq)',
    mode: 'aqueous',
    aqaRequiredPractical: true,
    solutionColor: '#E2E8F0',
    solutionTintOpacity: 0.24,
    cation: { formula: 'Na^+', name: 'Sodium ion', charge: 1 },
    anion: { formula: 'SO4^2-', name: 'Sulfate ion', charge: -2 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: false,
    cathode: {
      productName: 'Hydrogen',
      productFormula: 'H2(g)',
      appearance: 'gas',
      visualColor: '#38BDF8',
      observation: 'Colourless hydrogen gas bubbles rapidly (twice the volume of oxygen).',
      halfEquation: '2H^+ + 2e^- -> H2',
      process: 'Reduction',
      electronTransfer: 'Two H⁺ ions gain 2 electrons to make H₂.',
      explanation:
        'Sodium is MORE reactive than hydrogen, so H⁺ ions from water are reduced at the cathode.',
      gasTest: {
        testName: 'Burning splint test',
        procedure: 'Hold a lit splint to the collected cathode gas.',
        positiveResult: 'Produces a squeaky pop (confirms hydrogen gas).',
      },
    },
    anode: {
      productName: 'Oxygen',
      productFormula: 'O2(g)',
      appearance: 'gas',
      visualColor: '#60A5FA',
      observation: 'Colourless oxygen gas bubbles steadily at the positive anode.',
      halfEquation: '4OH^- -> O2 + 2H2O + 4e^-',
      process: 'Oxidation',
      electronTransfer: 'Four OH⁻ ions lose 4 electrons to form O₂ and 2H₂O.',
      explanation:
        'Sulfate is not a halide ion, so hydroxide ions (OH⁻) from water are discharged to form oxygen gas.',
      gasTest: {
        testName: 'Glowing splint test',
        procedure: 'Place a glowing splint into the collected anode gas.',
        positiveResult: 'Glowing splint relights (confirms oxygen gas).',
      },
    },
    remainingInSolution: {
      name: 'More concentrated sodium sulfate',
      formula: 'Na2SO4(aq)',
      phNote: 'Both Na⁺ and SO₄²⁻ stay in solution while water itself is decomposed into H₂ and O₂.',
    },
    overallEquation: '2H2O(l) -> 2H2(g) + O2(g)',
    examTip:
      'When neither the metal ion nor the acid anion is discharged, only water is broken down — yielding 2 volumes of H₂ for every 1 volume of O₂.',
  },
  {
    id: 'kbr-aq',
    name: 'Potassium bromide',
    formula: 'KBr(aq)',
    mode: 'aqueous',
    solutionColor: '#FEF9C3',
    solutionTintOpacity: 0.25,
    cation: { formula: 'K^+', name: 'Potassium ion', charge: 1 },
    anion: { formula: 'Br^-', name: 'Bromide ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: true,
    isAnionHalide: true,
    cathode: {
      productName: 'Hydrogen',
      productFormula: 'H2(g)',
      appearance: 'gas',
      visualColor: '#38BDF8',
      observation: 'Colourless hydrogen gas bubbles form at the negative cathode.',
      halfEquation: '2H^+ + 2e^- -> H2',
      process: 'Reduction',
      electronTransfer: 'Two H⁺ ions gain 2 electrons.',
      explanation:
        'Potassium is far MORE reactive than hydrogen, so H⁺ ions from water are reduced instead of K⁺.',
      gasTest: {
        testName: 'Burning splint test',
        procedure: 'Apply a lit splint to the collected cathode gas.',
        positiveResult: 'Squeaky pop confirms hydrogen gas.',
      },
    },
    anode: {
      productName: 'Bromine',
      productFormula: 'Br2(aq)',
      appearance: 'gas',
      visualColor: '#C2410C',
      observation: 'Orange-brown bromine liquid/vapour streams off the positive anode.',
      halfEquation: '2Br^- -> Br2 + 2e^-',
      process: 'Oxidation',
      electronTransfer: 'Two Br⁻ ions lose 2 electrons to form Br₂.',
      explanation:
        'Bromide (Br⁻) is a Group 7 halide ion, so it is oxidised at the anode instead of OH⁻.',
    },
    remainingInSolution: {
      name: 'Potassium hydroxide',
      formula: 'KOH(aq)',
      phNote: 'K⁺ and OH⁻ ions remain, making the solution strongly alkaline.',
    },
    overallEquation: '2KBr(aq) + 2H2O(l) -> H2(g) + Br2(aq) + 2KOH(aq)',
    examTip:
      'Halide ions are Cl⁻, Br⁻, and I⁻. Whenever a halide is present in a concentrated aqueous solution, the halogen forms at the anode.',
  },
  {
    id: 'agno3-aq',
    name: 'Silver nitrate',
    formula: 'AgNO3(aq)',
    mode: 'aqueous',
    solutionColor: '#F1F5F9',
    solutionTintOpacity: 0.24,
    cation: { formula: 'Ag^+', name: 'Silver ion', charge: 1 },
    anion: { formula: 'NO3^-', name: 'Nitrate ion', charge: -1 },
    isMetalMoreReactiveThanHydrogen: false,
    isAnionHalide: false,
    cathode: {
      productName: 'Silver',
      productFormula: 'Ag(s)',
      appearance: 'metal-coat',
      visualColor: '#94A3B8',
      observation: 'Bright metallic grey silver crystals plate onto the negative cathode.',
      halfEquation: 'Ag^+ + e^- -> Ag',
      process: 'Reduction',
      electronTransfer: 'Each Ag⁺ ion gains 1 electron.',
      explanation:
        'Silver is LESS reactive than hydrogen, so Ag⁺ ions are reduced to solid silver metal at the cathode.',
    },
    anode: {
      productName: 'Oxygen',
      productFormula: 'O2(g)',
      appearance: 'gas',
      visualColor: '#60A5FA',
      observation: 'Colourless oxygen bubbles rise from the positive anode.',
      halfEquation: '4OH^- -> O2 + 2H2O + 4e^-',
      process: 'Oxidation',
      electronTransfer: 'Four OH⁻ ions lose 4 electrons to produce O₂ and 2H₂O.',
      explanation:
        'Nitrate (NO₃⁻) is not a halide ion, so hydroxide ions (OH⁻) from water are oxidised to oxygen.',
      gasTest: {
        testName: 'Glowing splint test',
        procedure: 'Test the anode gas with a glowing wooden splint.',
        positiveResult: 'Relights the glowing splint (confirms oxygen gas).',
      },
    },
    remainingInSolution: {
      name: 'Nitric acid',
      formula: 'HNO3(aq)',
      phNote: 'H⁺ and NO₃⁻ remain in solution, lowering the pH.',
    },
    overallEquation: '4AgNO3(aq) + 2H2O(l) -> 4Ag(s) + O2(g) + 4HNO3(aq)',
    examTip:
      'Only metals below hydrogen in the reactivity series (mainly copper, silver, and gold at GCSE) deposit at the cathode from aqueous solution.',
  },
];

/**
 * Pure AQA rule evaluator for predicting aqueous products from ion properties.
 */
export function predictAqueousDischarge(params: {
  metalName: string;
  isMetalMoreReactiveThanHydrogen: boolean;
  anionName: string;
  isAnionHalide: boolean;
  halogenName?: string;
}): { cathodeProduct: string; anodeProduct: string } {
  const cathodeProduct = params.isMetalMoreReactiveThanHydrogen
    ? 'Hydrogen'
    : params.metalName;

  const anodeProduct = params.isAnionHalide
    ? params.halogenName ?? params.anionName
    : 'Oxygen';

  return { cathodeProduct, anodeProduct };
}

/**
 * Computes live circuit & chemical state for the Live Lab simulator.
 */
export function evaluateElectrolysis(
  experiment: ElectrolyteExperiment,
  physicalState: PhysicalState,
  isPowerOn: boolean,
  voltage: number
): LabSimulationResult {
  const ionsPresent: IonSpec[] =
    physicalState === 'aqueous'
      ? [experiment.cation, experiment.anion, ...WATER_IONS]
      : [experiment.cation, experiment.anion];

  if (physicalState === 'solid') {
    return {
      canConduct: false,
      currentAmps: 0,
      stateSummary:
        'Solid ionic lattice: ions are held in fixed positions by strong electrostatic forces and cannot move to carry charge.',
      ionsPresent,
      cathodeOutcome: null,
      anodeOutcome: null,
    };
  }

  if (!isPowerOn || voltage <= 0) {
    return {
      canConduct: true,
      currentAmps: 0,
      stateSummary:
        physicalState === 'molten'
          ? 'Molten electrolyte ready: ions are free to move, switch on the DC power supply to start electrolysis.'
          : 'Aqueous electrolyte ready: salt ions and H⁺ / OH⁻ ions from water are free to move. Switch on DC power to begin.',
      ionsPresent,
      cathodeOutcome: null,
      anodeOutcome: null,
      remainingInSolution: experiment.remainingInSolution,
    };
  }

  // Deterministic current calculation scaled by voltage (e.g., 6V -> ~1.4 A, 12V -> ~2.8 A)
  const baseConductivity = physicalState === 'molten' ? 0.26 : 0.22;
  const currentAmps = Number((voltage * baseConductivity).toFixed(2));

  return {
    canConduct: true,
    currentAmps,
    stateSummary:
      physicalState === 'molten'
        ? `Electrolysis active at ${voltage} V: mobile ions migrate to oppositely charged electrodes.`
        : `Aqueous electrolysis active at ${voltage} V: competing ions migrate; discharge follows AQA reactivity & halide rules.`,
    ionsPresent,
    cathodeOutcome: experiment.cathode,
    anodeOutcome: experiment.anode,
    remainingInSolution: experiment.remainingInSolution,
  };
}

export interface LabDepositionState {
  depositProgress: number; // 0 to 100
  depositedMassGrams: number; // realistic GCSE bench scale (e.g. 0.00 g -> ~1.60 g)
  elapsedSeconds: number;
}

export function createInitialDepositionState(): LabDepositionState {
  return {
    depositProgress: 0,
    depositedMassGrams: 0,
    elapsedSeconds: 0,
  };
}

/**
 * Advances cathode metal deposition over time proportionally to current (Faraday's law).
 * For non-metal (gas-only) cathodes, tracks elapsedSeconds while keeping metal mass at 0.
 */
export function stepLabDeposition(
  state: LabDepositionState,
  simulation: LabSimulationResult,
  experiment: ElectrolyteExperiment,
  deltaSeconds: number
): LabDepositionState {
  if (!simulation.canConduct || simulation.currentAmps <= 0 || deltaSeconds <= 0) {
    return state;
  }

  const nextElapsed = Number((state.elapsedSeconds + deltaSeconds).toFixed(2));
  const producesMetal =
    experiment.cathode.appearance === 'metal-coat' ||
    experiment.cathode.appearance === 'molten-metal';

  if (!producesMetal) {
    return {
      ...state,
      elapsedSeconds: nextElapsed,
    };
  }

  // Visual classroom pacing: at 6V (~1.3-1.6A) reaches full thick coat in ~10s; at 12V in ~5s
  const progressDelta = deltaSeconds * simulation.currentAmps * 7.2;
  const nextProgress = Math.min(100, Number((state.depositProgress + progressDelta).toFixed(1)));
  // Scale deposited mass cleanly up to ~1.60 g at 100% progress
  const nextMass = Number(((nextProgress / 100) * 1.6).toFixed(2));

  return {
    depositProgress: nextProgress,
    depositedMassGrams: nextMass,
    elapsedSeconds: nextElapsed,
  };
}

/**
 * Blue Cu2+(aq) solutions visibly fade as Cu2+ ions are reduced onto the cathode.
 */
export function computeSolutionOpacity(
  experiment: ElectrolyteExperiment,
  depositProgress: number
): number {
  const isCopperSolution =
    experiment.mode === 'aqueous' && experiment.cation.formula === 'Cu^2+';
  if (!isCopperSolution) {
    return experiment.solutionTintOpacity;
  }
  const fadeFactor = Math.min(1, Math.max(0, depositProgress / 100));
  return Number(
    Math.max(0.08, experiment.solutionTintOpacity * (1 - fadeFactor * 0.72)).toFixed(3)
  );
}

export const CELL_ANATOMY_PARTS: CellAnatomyPart[] = [
  {
    id: 'dc-power',
    pinNumber: 1,
    name: 'DC Power Supply',
    shortLabel: 'DC Power Supply',
    chargeOrRole: 'Direct Current Source',
    definition:
      'Provides a direct current (DC) so electrons flow in one constant direction, keeping one electrode permanently positive and the other permanently negative.',
    examNote:
      'Alternating current (AC) cannot be used because the electrodes would keep swapping polarity and no pure products would separate.',
    pinX: 350,
    pinY: 44,
    targetX: 350,
    targetY: 74,
  },
  {
    id: 'electron-flow',
    pinNumber: 2,
    name: 'External Electron Flow',
    shortLabel: 'Electron Flow (e⁻)',
    chargeOrRole: 'Anode → Cathode via wire',
    definition:
      'Delocalised electrons travel through the external metal wires from the positive anode, through the DC power supply, to the negative cathode.',
    examNote:
      'Important AQA distinction: electrons move through the wires and electrodes, whereas IONS move through the electrolyte!',
    pinX: 540,
    pinY: 78,
    targetX: 485,
    targetY: 96,
  },
  {
    id: 'cathode',
    pinNumber: 3,
    name: 'Cathode (Negative Electrode)',
    shortLabel: 'Cathode (−)',
    chargeOrRole: 'Negative (−) · Reduction occurs',
    definition:
      'The negative electrode connected to the negative terminal of the DC supply. Positive ions gain electrons here (Reduction).',
    examNote:
      'Remember PANIC: Positive is Anode, Negative Is Cathode. Reduction always happens at the cathode (OIL RIG).',
    pinX: 112,
    pinY: 222,
    targetX: 238,
    targetY: 245,
  },
  {
    id: 'anode',
    pinNumber: 4,
    name: 'Anode (Positive Electrode)',
    shortLabel: 'Anode (+)',
    chargeOrRole: 'Positive (+) · Oxidation occurs',
    definition:
      'The positive electrode connected to the positive terminal of the DC supply. Negative ions lose electrons here (Oxidation).',
    examNote:
      'Electrodes are usually made of graphite (carbon) or platinum because they conduct electricity and are inert (unreactive).',
    pinX: 588,
    pinY: 222,
    targetX: 462,
    targetY: 245,
  },
  {
    id: 'electrolyte',
    pinNumber: 5,
    name: 'Electrolyte',
    shortLabel: 'Electrolyte',
    chargeOrRole: 'Molten or aqueous ionic compound',
    definition:
      'A molten or dissolved ionic compound containing free-moving ions that conducts electricity and is broken down by the current.',
    examNote:
      'Solid ionic compounds cannot act as electrolytes because their ions are locked in a giant ionic lattice and cannot move.',
    pinX: 588,
    pinY: 360,
    targetX: 506,
    targetY: 360,
  },
  {
    id: 'cations',
    pinNumber: 6,
    name: 'Cations (Positive Ions)',
    shortLabel: 'Cations (+)',
    chargeOrRole: 'Move toward the Cathode (−)',
    definition:
      'Positively charged ions (metal ions or H⁺) that are attracted to the negative cathode, where they gain electrons to become neutral atoms.',
    examNote:
      'Tip: "Cat-ions" go to the "Cat-hode" — and the "t" in cation looks like a "+" sign.',
    pinX: 306,
    pinY: 266,
    targetX: 298,
    targetY: 298,
  },
  {
    id: 'anions',
    pinNumber: 7,
    name: 'Anions (Negative Ions)',
    shortLabel: 'Anions (−)',
    chargeOrRole: 'Move toward the Anode (+)',
    definition:
      'Negatively charged ions (non-metal ions or OH⁻) that are attracted to the positive anode, where they lose electrons.',
    examNote:
      'Tip: "An-ions" go to the "An-ode" — think "A Negative ION".',
    pinX: 396,
    pinY: 310,
    targetX: 404,
    targetY: 342,
  },
  {
    id: 'inert-electrodes',
    pinNumber: 8,
    name: 'Inert Graphite Rods',
    shortLabel: 'Inert Electrodes',
    chargeOrRole: 'Conductive & unreactive carbon',
    definition:
      'Solid graphite (carbon) rods immersed in the electrolyte. Graphite conducts electricity via delocalised electrons and does not react with most electrolytes.',
    examNote:
      'Exception to remember: in aluminium extraction at 950 °C, the graphite anodes DO react with oxygen to form CO₂ and must be replaced.',
    pinX: 112,
    pinY: 360,
    targetX: 224,
    targetY: 344,
  },
];
