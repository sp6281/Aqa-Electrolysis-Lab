export type ElectrolyteMode = 'molten' | 'aqueous';
export type PhysicalState = 'solid' | 'molten' | 'aqueous';
export type ProductAppearance = 'gas' | 'metal-coat' | 'molten-metal';

export interface IonSpec {
  formula: string; // e.g. 'Pb^2+', 'Br^-', 'H^+', 'OH^-'
  name: string;
  charge: number; // +1, +2, +3, -1, -2
  fromWater?: boolean;
}

export interface ElectrodeOutcome {
  productName: string;
  productFormula: string;
  appearance: ProductAppearance;
  visualColor: string;
  observation: string;
  halfEquation: string;
  process: 'Reduction' | 'Oxidation';
  electronTransfer: string;
  explanation: string;
  gasTest?: {
    testName: string;
    procedure: string;
    positiveResult: string;
  };
}

export interface ElectrolyteExperiment {
  id: string;
  name: string;
  formula: string;
  mode: ElectrolyteMode;
  aqaRequiredPractical?: boolean;
  meltingPointC?: number;
  solutionColor: string;
  solutionTintOpacity: number;
  cation: IonSpec;
  anion: IonSpec;
  isMetalMoreReactiveThanHydrogen: boolean;
  isAnionHalide: boolean;
  cathode: ElectrodeOutcome;
  anode: ElectrodeOutcome;
  remainingInSolution?: {
    name: string;
    formula: string;
    phNote: string;
  };
  overallEquation: string;
  examTip: string;
}

export interface LabSimulationResult {
  canConduct: boolean;
  currentAmps: number;
  stateSummary: string;
  ionsPresent: IonSpec[];
  cathodeOutcome: ElectrodeOutcome | null;
  anodeOutcome: ElectrodeOutcome | null;
  remainingInSolution?: ElectrolyteExperiment['remainingInSolution'];
}

export interface CellAnatomyPart {
  id: string;
  pinNumber: number;
  name: string;
  shortLabel: string;
  chargeOrRole: string;
  definition: string;
  examNote: string;
  pinX: number;
  pinY: number;
  targetX: number;
  targetY: number;
}

export interface ProductPredictionChallenge {
  id: string;
  experimentId: string;
  promptTitle: string;
  formula: string;
  mode: ElectrolyteMode;
  ionsHint: string[];
  correctCathode: string;
  correctAnode: string;
  correctRemaining?: string;
  cathodeOptions: string[];
  anodeOptions: string[];
  remainingOptions?: string[];
  cathodeReasoning: string;
  anodeReasoning: string;
  remainingReasoning?: string;
}

export interface HalfEquationSegment {
  type: 'text' | 'gap';
  value?: string; // for 'text'
  gapId?: string; // for 'gap'
  correctAnswer?: string; // for 'gap'
}

export interface HalfEquationChallenge {
  id: string;
  title: string;
  context: string;
  electrode: 'Cathode (−)' | 'Anode (+)';
  process: 'Reduction' | 'Oxidation';
  segments: HalfEquationSegment[];
  tokenBank: string[];
  fullEquation: string;
  explanation: string;
  hint: string;
}

export interface AluminiumFurnaceState {
  hasCryolite: boolean;
  temperatureC: number;
  isPowerOn: boolean;
  anodeMassPercent: number; // 100 down to 15
  moltenAlDepthPercent: number; // 0 up to 100
  co2ProducedKg: number;
  alProducedKg: number;
  elapsedHours: number;
}

export interface AluminiumEvaluation {
  meltingPointC: number;
  isMolten: boolean;
  isConducting: boolean;
  anodeNeedsReplacement: boolean;
  relativeEnergyCostPercent: number;
  statusLabel: string;
  explanation: string;
}
