import type { ElectrolyteExperiment } from './types';

export type ElectrodeSide = 'cathode' | 'anode';

export type MechanismKind =
  | 'cathode-hydrogen'
  | 'cathode-metal'
  | 'anode-halide'
  | 'anode-hydroxide'
  | 'aluminium-cathode'
  | 'aluminium-anode';

export interface MicroscopeStep {
  stepNumber: 1 | 2 | 3;
  title: string;
  summary: string;
  equationBadge: string;
}

export interface ElectrodeMechanism {
  kind: MechanismKind;
  side: ElectrodeSide;
  electrodeLabel: string;
  processLabel: 'Reduction (Gain of e⁻)' | 'Oxidation (Loss of e⁻)';
  productName: string;
  productFormula: string;
  isGas: boolean;
  gasRisingLabel?: string; // e.g. "Hydrogen gas (H₂)"
  reactingIonSymbol: string; // Unicode, e.g. "H⁺", "Cl⁻", "Cu²⁺", "OH⁻"
  reactingIonCount: number; // 1, 2, or 4
  electronsTransferred: number; // 1, 2, 3, or 4
  electronDirection: 'into-solution' | 'into-electrode';
  atomSymbol: string; // e.g. "H", "Cl", "Cu", "O"
  productMoleculeFormula: string; // e.g. "H₂", "Cl₂", "Cu", "O₂", "CO₂"
  productColor: string;
  ionFillColor: string;
  ionStrokeColor: string;
  spectatorIonSymbol?: string; // e.g. "Na⁺", "SO₄²⁻", "H⁺", "OH⁻"
  spectatorNote?: string;
  halfEquation: string;
  secondaryReaction?: string; // e.g. "C(s) + O2(g) -> CO2(g)" for aluminium anode
  steps: [MicroscopeStep, MicroscopeStep, MicroscopeStep];
}

export function formatUnicodeIon(raw: string): string {
  return raw
    .replace(/\^2\+/g, '²⁺')
    .replace(/\^3\+/g, '³⁺')
    .replace(/\^\+/g, '⁺')
    .replace(/\^2-/g, '²⁻')
    .replace(/\^-/g, '⁻')
    .replace(/4/g, '₄')
    .replace(/3/g, '₃')
    .replace(/2/g, '₂');
}

export function formatGasRiseLabel(productName: string, productFormula: string): string {
  const cleanFormula = productFormula.replace(/\((g|aq|l|s)\)/g, '');
  const unicodeFormula = cleanFormula.replace(/2/g, '₂');
  if (productName === 'Bromine' || productName === 'Iodine') {
    return `${productName} vapour (${unicodeFormula})`;
  }
  return `${productName} gas (${unicodeFormula})`;
}

/**
 * Derives the exact atomic-scale electrode mechanism for zooming into
 * either the Cathode (−) or Anode (+) of any Live Lab experiment.
 */
export function getElectrodeMechanism(
  experiment: ElectrolyteExperiment,
  side: ElectrodeSide
): ElectrodeMechanism {
  const isAqueous = experiment.mode === 'aqueous';
  const cationUni = formatUnicodeIon(experiment.cation.formula);
  const anionUni = formatUnicodeIon(experiment.anion.formula);

  if (side === 'cathode') {
    const outcome = experiment.cathode;

    // Case 1: Hydrogen gas formed at cathode in aqueous solutions of reactive metals
    if (outcome.productName === 'Hydrogen') {
      return {
        kind: 'cathode-hydrogen',
        side: 'cathode',
        electrodeLabel: 'Cathode (−) Surface',
        processLabel: 'Reduction (Gain of e⁻)',
        productName: 'Hydrogen',
        productFormula: 'H2(g)',
        isGas: true,
        gasRisingLabel: 'Hydrogen gas (H₂)',
        reactingIonSymbol: 'H⁺',
        reactingIonCount: 2,
        electronsTransferred: 2,
        electronDirection: 'into-solution',
        atomSymbol: 'H',
        productMoleculeFormula: 'H₂',
        productColor: '#38BDF8',
        ionFillColor: '#DBEAFE',
        ionStrokeColor: '#0284C7',
        spectatorIonSymbol: cationUni,
        spectatorNote: `${cationUni} stays in solution (${experiment.cation.name.replace(' ion', '')} is more reactive than H)`,
        halfEquation: outcome.halfEquation,
        steps: [
          {
            stepNumber: 1,
            title: '1. Ions attracted to Cathode (−)',
            summary: `Positively charged H⁺ ions from water move to the negative cathode while ${cationUni} ions remain in solution.`,
            equationBadge: '2H⁺ → Cathode (−)',
          },
          {
            stepNumber: 2,
            title: '2. Electrons gained (Reduction)',
            summary:
              'Each H⁺ ion picks up 1 electron from the graphite cathode surface, forming two neutral hydrogen atoms (H).',
            equationBadge: '2H⁺ + 2e⁻ → 2H',
          },
          {
            stepNumber: 3,
            title: '3. Atoms pair up into H₂ gas',
            summary:
              'Two neutral H atoms bond covalently together (H—H) to form a hydrogen gas molecule (H₂) that bubbles up out of the electrolyte.',
            equationBadge: 'H + H → H₂(g) ↑',
          },
        ],
      };
    }

    // Case 2: Metal cation reduced to metal atom at cathode
    const charge = Math.abs(experiment.cation.charge);
    const atomSym = outcome.productFormula.replace(/\((s|l|g|aq)\)/g, '');
    return {
      kind: 'cathode-metal',
      side: 'cathode',
      electrodeLabel: 'Cathode (−) Surface',
      processLabel: 'Reduction (Gain of e⁻)',
      productName: outcome.productName,
      productFormula: outcome.productFormula,
      isGas: false,
      reactingIonSymbol: cationUni,
      reactingIonCount: 1,
      electronsTransferred: charge,
      electronDirection: 'into-solution',
      atomSymbol: atomSym,
      productMoleculeFormula: atomSym,
      productColor: outcome.visualColor,
      ionFillColor: '#DBEAFE',
      ionStrokeColor: '#0284C7',
      spectatorIonSymbol: isAqueous ? 'H⁺' : undefined,
      spectatorNote: isAqueous
        ? `H⁺ stays in solution (${outcome.productName} is less reactive than H)`
        : undefined,
      halfEquation: outcome.halfEquation,
      steps: [
        {
          stepNumber: 1,
          title: '1. Metal cations attracted',
          summary: `Positively charged ${cationUni} ions migrate through the ${
            isAqueous ? 'aqueous solution' : 'molten salt'
          } to the negative cathode.`,
          equationBadge: `${cationUni} → Cathode (−)`,
        },
        {
          stepNumber: 2,
          title: '2. Electrons gained (Reduction)',
          summary: `Each ${cationUni} ion gains ${charge} electron${
            charge > 1 ? 's' : ''
          } directly from the negative graphite surface.`,
          equationBadge: `${cationUni} + ${charge > 1 ? charge : ''}e⁻ → ${atomSym}`,
        },
        {
          stepNumber: 3,
          title: `3. ${outcome.productName} metal forms`,
          summary:
            outcome.appearance === 'molten-metal'
              ? `Neutral ${atomSym} atoms accumulate as silvery molten ${outcome.productName.toLowerCase()} beneath the cathode.`
              : `Neutral ${atomSym} atoms pack together in metallic layers, plating onto the cathode surface.`,
          equationBadge: `${atomSym} atoms deposit`,
        },
      ],
    };
  }

  // ==================== ANODE (+) MECHANISMS ====================
  const outcome = experiment.anode;

  // Case 3: Hydroxide oxidation to Oxygen gas + Water (AQA Higher Tier)
  if (outcome.productName === 'Oxygen') {
    return {
      kind: 'anode-hydroxide',
      side: 'anode',
      electrodeLabel: 'Anode (+) Surface',
      processLabel: 'Oxidation (Loss of e⁻)',
      productName: 'Oxygen',
      productFormula: 'O2(g)',
      isGas: true,
      gasRisingLabel: 'Oxygen gas (O₂)',
      reactingIonSymbol: 'OH⁻',
      reactingIonCount: 4,
      electronsTransferred: 4,
      electronDirection: 'into-electrode',
      atomSymbol: 'O',
      productMoleculeFormula: 'O₂',
      productColor: '#60A5FA',
      ionFillColor: '#FEE2E2',
      ionStrokeColor: '#DC2626',
      spectatorIonSymbol: anionUni,
      spectatorNote: `${anionUni} stays in solution (not a halide ion)`,
      halfEquation: outcome.halfEquation,
      steps: [
        {
          stepNumber: 1,
          title: '1. Hydroxide ions attracted',
          summary: `Four OH⁻ ions from water migrate to the positive anode, while ${anionUni} ions remain in solution.`,
          equationBadge: '4OH⁻ → Anode (+)',
        },
        {
          stepNumber: 2,
          title: '2. Electrons lost (Oxidation)',
          summary:
            'Each of the four OH⁻ ions loses 1 electron into the positive graphite anode (4e⁻ flow up into the wire).',
            equationBadge: '4OH⁻ − 4e⁻ → 4OH',
        },
        {
          stepNumber: 3,
          title: '3. Atoms rearrange into O₂ + 2H₂O',
          summary:
            'Two oxygen atoms join covalently to escape as Oxygen gas (O₂↑), while the remaining atoms form 2 neutral water molecules (2H₂O).',
          equationBadge: 'O₂(g) ↑ + 2H₂O(l)',
        },
      ],
    };
  }

  // Case 4: Halide oxidation to diatomic Halogen gas (Cl₂, Br₂, I₂)
  const rawHalogen = outcome.productFormula.replace(/\((g|aq|l|s)\)/g, '');
  const atomSym = rawHalogen.replace('2', '');
  const moleculeUni = rawHalogen.replace('2', '₂');
  return {
    kind: 'anode-halide',
    side: 'anode',
    electrodeLabel: 'Anode (+) Surface',
    processLabel: 'Oxidation (Loss of e⁻)',
    productName: outcome.productName,
    productFormula: outcome.productFormula,
    isGas: true,
    gasRisingLabel: formatGasRiseLabel(outcome.productName, outcome.productFormula),
    reactingIonSymbol: anionUni,
    reactingIonCount: 2,
    electronsTransferred: 2,
    electronDirection: 'into-electrode',
    atomSymbol: atomSym,
    productMoleculeFormula: moleculeUni,
    productColor: outcome.visualColor,
    ionFillColor: '#FEE2E2',
    ionStrokeColor: '#DC2626',
    spectatorIonSymbol: isAqueous ? 'OH⁻' : undefined,
    spectatorNote: isAqueous
      ? `OH⁻ stays in solution (${anionUni} is a halide ion)`
      : undefined,
    halfEquation: outcome.halfEquation,
    steps: [
      {
        stepNumber: 1,
        title: '1. Halide ions attracted to Anode (+)',
        summary: `Two negatively charged ${anionUni} ions move toward the positive graphite anode surface.`,
        equationBadge: `2${anionUni} → Anode (+)`,
      },
      {
        stepNumber: 2,
        title: '2. Electrons lost (Oxidation)',
        summary: `Each ${anionUni} ion transfers 1 electron into the positive anode (2e⁻ travel up the circuit), leaving two neutral ${atomSym} atoms.`,
        equationBadge: `2${anionUni} → 2${atomSym} + 2e⁻`,
      },
      {
        stepNumber: 3,
        title: `3. Atoms bond into ${moleculeUni} gas`,
        summary: `The two neutral ${atomSym} atoms join covalently (${atomSym}—${atomSym}) to form a ${outcome.productName.toLowerCase()} molecule (${moleculeUni}) rising out of the electrolyte.`,
        equationBadge: `${atomSym} + ${atomSym} → ${moleculeUni} ↑`,
      },
    ],
  };
}

/**
 * Atomic-scale mechanism for Aluminium Oxide in Cryolite (Hall-Héroult cell).
 */
export function getAluminiumElectrodeMechanism(side: ElectrodeSide): ElectrodeMechanism {
  if (side === 'cathode') {
    return {
      kind: 'aluminium-cathode',
      side: 'cathode',
      electrodeLabel: 'Carbon Lining Cathode (−)',
      processLabel: 'Reduction (Gain of e⁻)',
      productName: 'Aluminium',
      productFormula: 'Al(l)',
      isGas: false,
      reactingIonSymbol: 'Al³⁺',
      reactingIonCount: 1,
      electronsTransferred: 3,
      electronDirection: 'into-solution',
      atomSymbol: 'Al',
      productMoleculeFormula: 'Al',
      productColor: '#94A3B8',
      ionFillColor: '#DBEAFE',
      ionStrokeColor: '#0284C7',
      halfEquation: 'Al^3+ + 3e^- -> Al',
      steps: [
        {
          stepNumber: 1,
          title: '1. Al³⁺ ions sink to Cathode (−)',
          summary:
            'Free-moving aluminium ions (Al³⁺) from molten Al₂O₃ in cryolite are attracted to the negative carbon-lined tank base.',
          equationBadge: 'Al³⁺ → Cathode (−)',
        },
        {
          stepNumber: 2,
          title: '2. Three electrons gained (Reduction)',
          summary:
            'Each Al³⁺ ion accepts 3 electrons from the carbon lining to become a neutral aluminium atom.',
          equationBadge: 'Al³⁺ + 3e⁻ → Al',
        },
        {
          stepNumber: 3,
          title: '3. Molten aluminium pools at base',
          summary:
            'At 950 °C (above aluminium’s 660 °C melting point), dense molten Al(l) collects at the bottom and is siphoned out.',
          equationBadge: 'Al(l) pools at tank base',
        },
      ],
    };
  }

  return {
    kind: 'aluminium-anode',
    side: 'anode',
    electrodeLabel: 'Hot Graphite Anode (+) Block',
    processLabel: 'Oxidation (Loss of e⁻)',
    productName: 'Oxygen → Carbon dioxide',
    productFormula: 'CO2(g)',
    isGas: true,
    gasRisingLabel: 'Carbon dioxide gas (CO₂)',
    reactingIonSymbol: 'O²⁻',
    reactingIonCount: 2,
    electronsTransferred: 4,
    electronDirection: 'into-electrode',
    atomSymbol: 'O',
    productMoleculeFormula: 'CO₂',
    productColor: '#64748B',
    ionFillColor: '#FEE2E2',
    ionStrokeColor: '#DC2626',
    halfEquation: '2O^2- -> O2 + 4e^-',
    secondaryReaction: 'C(s) + O2(g) -> CO2(g)',
    steps: [
      {
        stepNumber: 1,
        title: '1. Oxide ions reach Carbon Anode (+)',
        summary:
          'Two O²⁻ ions from dissolved alumina migrate upward to the positive graphite (carbon) anode blocks.',
        equationBadge: '2O²⁻ → Carbon Anode (+)',
      },
      {
        stepNumber: 2,
        title: '2. Four electrons lost → O₂ forms',
        summary:
          'Each O²⁻ ion loses 2 electrons (4e⁻ total enter the positive busbar), and the two O atoms pair up into an O₂ molecule.',
        equationBadge: '2O²⁻ → O₂ + 4e⁻',
      },
      {
        stepNumber: 3,
        title: '3. Hot O₂ burns Carbon Anode to CO₂',
        summary:
          'At 950 °C, oxygen immediately reacts with a carbon atom (C) from the graphite electrode, stripping it away as Carbon dioxide gas (CO₂↑).',
        equationBadge: 'C(s) + O₂(g) → CO₂(g) ↑',
      },
    ],
  };
}
