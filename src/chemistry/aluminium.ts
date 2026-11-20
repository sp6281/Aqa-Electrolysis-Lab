import type { AluminiumEvaluation, AluminiumFurnaceState } from './types';

export const PURE_ALUMINA_MP_C = 2072;
export const CRYOLITE_MIXTURE_MP_C = 950;
export const MIN_ANODE_MASS_PERCENT = 18;

export function createInitialAluminiumState(): AluminiumFurnaceState {
  return {
    hasCryolite: false,
    temperatureC: 950,
    isPowerOn: false,
    anodeMassPercent: 100,
    moltenAlDepthPercent: 12,
    co2ProducedKg: 0,
    alProducedKg: 0,
    elapsedHours: 0,
  };
}

/**
 * Evaluates whether the alumina / cryolite bath is molten, conducts current,
 * and computes relative heating energy cost vs pure Al2O3 at 2072 °C.
 */
export function evaluateFurnaceState(state: AluminiumFurnaceState): AluminiumEvaluation {
  const meltingPointC = state.hasCryolite ? CRYOLITE_MIXTURE_MP_C : PURE_ALUMINA_MP_C;
  const isMolten = state.temperatureC >= meltingPointC;
  const anodeNeedsReplacement = state.anodeMassPercent <= MIN_ANODE_MASS_PERCENT;
  const isConducting = isMolten && state.isPowerOn && !anodeNeedsReplacement;

  // Relative thermal energy cost normalized against melting pure Al2O3 at 2072 °C (~100%)
  const relativeEnergyCostPercent = Math.round(
    Math.min(115, Math.max(20, (state.temperatureC / PURE_ALUMINA_MP_C) * 100))
  );

  if (!isMolten) {
    return {
      meltingPointC,
      isMolten: false,
      isConducting: false,
      anodeNeedsReplacement,
      relativeEnergyCostPercent,
      statusLabel: 'Solid Electrolyte — No Current',
      explanation: state.hasCryolite
        ? `Temperature (${state.temperatureC} °C) is below the 950 °C melting point of the alumina-cryolite mixture. Raise temperature to at least 950 °C to free the Al³⁺ and O²⁻ ions.`
        : `Pure Al₂O₃ melts at 2072 °C. At ${state.temperatureC} °C it remains a solid ionic lattice so ions cannot move. Add molten cryolite to lower the melting point to 950 °C.`,
    };
  }

  if (anodeNeedsReplacement) {
    return {
      meltingPointC,
      isMolten: true,
      isConducting: false,
      anodeNeedsReplacement: true,
      relativeEnergyCostPercent,
      statusLabel: 'Anodes Worn Away — Replacement Needed',
      explanation:
        'Oxygen produced at the anodes reacted with the hot graphite (C + O₂ → CO₂), wearing them down. Replace the positive carbon anodes to resume extraction.',
    };
  }

  if (!state.isPowerOn) {
    return {
      meltingPointC,
      isMolten: true,
      isConducting: false,
      anodeNeedsReplacement: false,
      relativeEnergyCostPercent,
      statusLabel: 'Molten Bath Ready — Power Off',
      explanation: state.hasCryolite
        ? 'Al₂O₃ is dissolved in molten cryolite at a much lower operating temperature, saving over 50% of heating energy. Switch on DC power to extract aluminium.'
        : 'Pure Al₂O₃ is molten, but sustaining over 2072 °C requires huge amounts of electrical/thermal energy and makes extraction uneconomical.',
    };
  }

  return {
    meltingPointC,
    isMolten: true,
    isConducting: true,
    anodeNeedsReplacement: false,
    relativeEnergyCostPercent,
    statusLabel: state.hasCryolite
      ? 'Extracting Aluminium (Cryolite Bath Active)'
      : 'Extracting Aluminium (Extreme Energy Cost)',
    explanation:
      'Al³⁺ ions are reduced to molten aluminium at the carbon-lined cathode (bottom), while O²⁻ ions form O₂ at the carbon anodes and immediately burn carbon to CO₂ gas.',
  };
}

/**
 * Advances the Hall-Héroult cell by deltaHours when conducting.
 */
export function stepAluminiumCell(
  state: AluminiumFurnaceState,
  deltaHours: number
): AluminiumFurnaceState {
  const evaluation = evaluateFurnaceState(state);
  if (!evaluation.isConducting || deltaHours <= 0) {
    return state;
  }

  // Carbon anodes wear down by ~11% per simulated hour (visual pacing for classroom clarity)
  const nextAnodeMass = Math.max(
    MIN_ANODE_MASS_PERCENT,
    Number((state.anodeMassPercent - deltaHours * 11).toFixed(1))
  );
  const nextDepth = Math.min(
    94,
    Number((state.moltenAlDepthPercent + deltaHours * 9.5).toFixed(1))
  );

  // Stoichiometric ratios: 4Al (108 g) produced per 3CO2 (132 g)
  const alDeltaKg = deltaHours * 12;
  const co2DeltaKg = deltaHours * 14.7;

  return {
    ...state,
    anodeMassPercent: nextAnodeMass,
    moltenAlDepthPercent: nextDepth,
    alProducedKg: Number((state.alProducedKg + alDeltaKg).toFixed(1)),
    co2ProducedKg: Number((state.co2ProducedKg + co2DeltaKg).toFixed(1)),
    elapsedHours: Number((state.elapsedHours + deltaHours).toFixed(1)),
    isPowerOn: nextAnodeMass <= MIN_ANODE_MASS_PERCENT ? false : state.isPowerOn,
  };
}

export function replaceCarbonAnodes(state: AluminiumFurnaceState): AluminiumFurnaceState {
  return {
    ...state,
    anodeMassPercent: 100,
  };
}

export function tapMoltenAluminium(state: AluminiumFurnaceState): AluminiumFurnaceState {
  return {
    ...state,
    moltenAlDepthPercent: 12,
  };
}
