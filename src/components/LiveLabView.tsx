import { useEffect, useState } from 'react';
import { Flame, Microscope, Power, RotateCcw, TestTube2, Zap } from 'lucide-react';
import {
  ELECTROLYTE_EXPERIMENTS,
  createInitialDepositionState,
  evaluateElectrolysis,
  stepLabDeposition,
  type LabDepositionState,
} from '../chemistry/electrolytes';
import {
  getElectrodeMechanism,
  type ElectrodeSide,
} from '../chemistry/microscope';
import type { ElectrolyteMode, PhysicalState } from '../chemistry/types';
import { ChemFormula } from './ChemFormula';
import { ElectrolyticCellSVG } from './ElectrolyticCellSVG';
import { ElectrodeZoomView } from './ElectrodeZoomSVG';

export function LiveLabView() {
  const [modeFilter, setModeFilter] = useState<ElectrolyteMode>('molten');
  const [selectedId, setSelectedId] = useState<string>('pbbr2-molten');
  const [physicalState, setPhysicalState] = useState<PhysicalState>('molten');
  const [isPowerOn, setIsPowerOn] = useState<boolean>(false);
  const [voltage, setVoltage] = useState<number>(6);
  const [activeGasTest, setActiveGasTest] = useState<'cathode' | 'anode' | null>(null);
  const [zoomTarget, setZoomTarget] = useState<ElectrodeSide | null>(null);
  const [deposition, setDeposition] = useState<LabDepositionState>(createInitialDepositionState);

  const experiment =
    ELECTROLYTE_EXPERIMENTS.find((e) => e.id === selectedId) ?? ELECTROLYTE_EXPERIMENTS[0];

  const filteredExperiments = ELECTROLYTE_EXPERIMENTS.filter((e) => e.mode === modeFilter);
  const simulation = evaluateElectrolysis(experiment, physicalState, isPowerOn, voltage);
  const activeMechanism = zoomTarget ? getElectrodeMechanism(experiment, zoomTarget) : null;
  const producesMetal =
    experiment.cathode.appearance === 'metal-coat' ||
    experiment.cathode.appearance === 'molten-metal';

  // Live electrolysis timer: progressively builds up deposited metal proportional to current
  useEffect(() => {
    if (!simulation.canConduct || simulation.currentAmps <= 0) return;
    const timer = window.setInterval(() => {
      setDeposition((prev) => stepLabDeposition(prev, simulation, experiment, 0.25));
    }, 250);
    return () => window.clearInterval(timer);
  }, [simulation.canConduct, simulation.currentAmps, experiment]);

  const handleModeChange = (nextMode: ElectrolyteMode) => {
    setModeFilter(nextMode);
    const firstInMode = ELECTROLYTE_EXPERIMENTS.find((e) => e.mode === nextMode);
    if (firstInMode) {
      setSelectedId(firstInMode.id);
      setPhysicalState(firstInMode.mode);
      setActiveGasTest(null);
      setDeposition(createInitialDepositionState());
    }
  };

  const handleSelectExperiment = (id: string) => {
    const found = ELECTROLYTE_EXPERIMENTS.find((e) => e.id === id);
    if (!found) return;
    setSelectedId(found.id);
    setPhysicalState(found.mode);
    setActiveGasTest(null);
    setDeposition(createInitialDepositionState());
  };

  const handleReset = () => {
    setIsPowerOn(false);
    setVoltage(6);
    setPhysicalState(experiment.mode);
    setActiveGasTest(null);
    setZoomTarget(null);
    setDeposition(createInitialDepositionState());
  };

  return (
    <div className="space-y-6">
      {/* Compact Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            AQA GCSE Chemistry 4.4.3 · Molten &amp; Aqueous Electrolysis Simulator
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Live Electrolysis Bench
          </h1>
        </div>

        {/* Mode Segmented Control: Molten vs Aqueous */}
        <div
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          role="group"
          aria-label="Electrolyte type"
        >
          <button
            type="button"
            onClick={() => handleModeChange('molten')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modeFilter === 'molten'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Molten Salts (l)
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('aqueous')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modeFilter === 'aqueous'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Aqueous Solutions (aq)
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout (62% Left Stage / 38% Right Control & Reaction Deck) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT ZONE: Interactive Cell Stage + Observations + Half Equations */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-5">
          {/* Camera / Microscope Zoom Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
              <Microscope className="w-3.5 h-3.5 text-[#0F4C81]" />
              Inspect Electrode Chemistry
            </span>
            <div
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Cell view zoom"
            >
              <button
                type="button"
                onClick={() => setZoomTarget(null)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  zoomTarget === null
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Full Cell
              </button>
              <button
                type="button"
                disabled={physicalState === 'solid'}
                onClick={() => {
                  setIsPowerOn(true);
                  setZoomTarget('cathode');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  physicalState === 'solid'
                    ? 'text-slate-400 cursor-not-allowed'
                    : zoomTarget === 'cathode'
                      ? 'bg-[#0284C7] text-white shadow-sm cursor-pointer'
                      : 'text-slate-700 hover:text-slate-900 cursor-pointer'
                }`}
              >
                Zoom: Cathode (−)
              </button>
              <button
                type="button"
                disabled={physicalState === 'solid'}
                onClick={() => {
                  setIsPowerOn(true);
                  setZoomTarget('anode');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  physicalState === 'solid'
                    ? 'text-slate-400 cursor-not-allowed'
                    : zoomTarget === 'anode'
                      ? 'bg-[#DC2626] text-white shadow-sm cursor-pointer'
                      : 'text-slate-700 hover:text-slate-900 cursor-pointer'
                }`}
              >
                Zoom: Anode (+)
              </button>
            </div>
          </div>

          {/* Primary Apparatus SVG OR Atomic Microscope Zoom */}
          {zoomTarget && activeMechanism && physicalState !== 'solid' ? (
            <ElectrodeZoomView
              mechanism={activeMechanism}
              isActive={simulation.canConduct && isPowerOn}
              depositProgress={deposition.depositProgress}
              onExitZoom={() => setZoomTarget(null)}
            />
          ) : (
            <ElectrolyticCellSVG
              experiment={experiment}
              physicalState={physicalState}
              isPowerOn={isPowerOn}
              voltage={voltage}
              simulation={simulation}
              activeGasTest={activeGasTest}
              depositProgress={deposition.depositProgress}
              depositedMassGrams={deposition.depositedMassGrams}
              onZoomElectrode={(side) => {
                setIsPowerOn(true);
                setZoomTarget(side);
              }}
            />
          )}

          {/* Live Status Summary Strip */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="text-slate-900">
                  {experiment.name} (<ChemFormula text={experiment.formula} />)
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {physicalState === 'solid'
                    ? 'Solid Ionic Lattice'
                    : physicalState === 'molten'
                      ? 'Molten Electrolyte'
                      : 'Aqueous Solution'}
                </span>
                {experiment.aqaRequiredPractical && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#0F4C81]">AQA Required Practical 3</span>
                  </>
                )}
              </div>
              <p className="text-sm text-slate-700">{simulation.stateSummary}</p>
            </div>

            <div className="flex items-center gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0 sm:pl-4">
              <div>
                <div className="text-xs text-slate-500">Current</div>
                <div className="text-lg font-mono font-semibold tabular-nums text-slate-900">
                  {simulation.currentAmps.toFixed(2)} A
                </div>
              </div>
              {producesMetal && physicalState !== 'solid' && (
                <div>
                  <div className="text-xs text-slate-500">
                    {experiment.cathode.productName} Deposited
                  </div>
                  <div
                    className="text-lg font-mono font-semibold tabular-nums text-amber-800"
                    data-testid="metal-mass-readout"
                  >
                    +{deposition.depositedMassGrams.toFixed(2)} g
                  </div>
                </div>
              )}
              <div>
                <div className="text-xs text-slate-500">Ions Present</div>
                <div className="text-sm font-mono font-medium text-slate-800">
                  {simulation.ionsPresent.map((ion, idx) => (
                    <span key={ion.formula}>
                      <ChemFormula text={ion.formula} />
                      {idx < simulation.ionsPresent.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Electrode Products & Half Equations Panel */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Products, Observations &amp; Half Equations
              </h2>
              <span className="text-xs font-medium text-slate-500">
                OIL RIG · Oxidation Is Loss · Reduction Is Gain
              </span>
            </div>

            {!simulation.cathodeOutcome || !simulation.anodeOutcome ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  {physicalState === 'solid'
                    ? 'No products formed — solid ionic compounds cannot conduct electricity because their ions are fixed in place.'
                    : 'Switch on the DC Power Supply to observe products forming at each electrode and reveal the half equations.'}
                </p>
                {physicalState === 'solid' && (
                  <button
                    type="button"
                    onClick={() => setPhysicalState(experiment.mode)}
                    className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors cursor-pointer"
                  >
                    <Flame className="w-4 h-4" />
                    {experiment.mode === 'molten'
                      ? 'Melt the Salt (Free the Ions)'
                      : 'Dissolve in Water (Free the Ions)'}
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                  {/* Cathode Column */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0284C7]">
                        Cathode (−) · {simulation.cathodeOutcome.process}
                      </span>
                      <span className="text-xs font-mono text-slate-500">Gains e⁻</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {simulation.cathodeOutcome.productName}
                      </h3>
                      <ChemFormula
                        text={simulation.cathodeOutcome.productFormula}
                        className="text-sm font-semibold text-slate-700"
                      />
                    </div>
                    <div className="bg-slate-50 rounded-lg px-3.5 py-2.5 border border-slate-200/80">
                      <div className="text-xs text-slate-500 mb-1">Half Equation (Higher Tier)</div>
                      <div className="text-base font-semibold text-slate-900">
                        <ChemFormula text={simulation.cathodeOutcome.halfEquation} />
                      </div>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Observation: </span>
                      {simulation.cathodeOutcome.observation}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Why: </span>
                      {simulation.cathodeOutcome.explanation}
                    </p>
                    {simulation.cathodeOutcome.gasTest && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveGasTest(activeGasTest === 'cathode' ? null : 'cathode')
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                            activeGasTest === 'cathode'
                              ? 'bg-amber-50 border-amber-400 text-amber-900'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <TestTube2 className="w-3.5 h-3.5" />
                          {activeGasTest === 'cathode'
                            ? 'Hide Cathode Gas Test'
                            : `Test Cathode Gas (${simulation.cathodeOutcome.gasTest.testName})`}
                        </button>
                        {activeGasTest === 'cathode' && (
                          <p className="mt-2 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-md p-2.5">
                            {simulation.cathodeOutcome.gasTest.positiveResult}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Anode Column */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#DC2626]">
                        Anode (+) · {simulation.anodeOutcome.process}
                      </span>
                      <span className="text-xs font-mono text-slate-500">Loses e⁻</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {simulation.anodeOutcome.productName}
                      </h3>
                      <ChemFormula
                        text={simulation.anodeOutcome.productFormula}
                        className="text-sm font-semibold text-slate-700"
                      />
                    </div>
                    <div className="bg-slate-50 rounded-lg px-3.5 py-2.5 border border-slate-200/80">
                      <div className="text-xs text-slate-500 mb-1">Half Equation (Higher Tier)</div>
                      <div className="text-base font-semibold text-slate-900">
                        <ChemFormula text={simulation.anodeOutcome.halfEquation} />
                      </div>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Observation: </span>
                      {simulation.anodeOutcome.observation}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Why: </span>
                      {simulation.anodeOutcome.explanation}
                    </p>
                    {simulation.anodeOutcome.gasTest && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveGasTest(activeGasTest === 'anode' ? null : 'anode')
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                            activeGasTest === 'anode'
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <TestTube2 className="w-3.5 h-3.5" />
                          {activeGasTest === 'anode'
                            ? 'Hide Anode Gas Test'
                            : `Test Anode Gas (${simulation.anodeOutcome.gasTest.testName})`}
                        </button>
                        {activeGasTest === 'anode' && (
                          <p className="mt-2 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-md p-2.5">
                            {simulation.anodeOutcome.gasTest.positiveResult}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Remaining Solution & Overall Equation Footer */}
                <div className="px-5 py-4 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500">Overall Reaction</div>
                    <div className="text-sm font-semibold text-slate-900">
                      <ChemFormula text={experiment.overallEquation} />
                    </div>
                  </div>
                  {simulation.remainingInSolution && (
                    <div className="sm:text-right space-y-0.5 max-w-md">
                      <div className="text-xs font-semibold text-slate-500">
                        Remaining in Solution:{' '}
                        <span className="text-slate-900">
                          {simulation.remainingInSolution.name} (
                          <ChemFormula text={simulation.remainingInSolution.formula} />)
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {simulation.remainingInSolution.phNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT ZONE: Experiment Controls & Salt Library */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-5">
          {/* Power & State Control Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Apparatus Controls</h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Primary Power Toggle CTA */}
            <button
              type="button"
              onClick={() => setIsPowerOn((prev) => !prev)}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isPowerOn
                  ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                  : 'bg-[#0F4C81] hover:bg-[#0B3B66] text-white'
              }`}
            >
              <Power className="w-4 h-4" />
              {isPowerOn ? 'Switch Power Off' : 'Switch Power On'}
            </button>

            {/* Physical State Selector (Solid vs Molten/Aqueous — AQA key concept!) */}
            <div className="space-y-2 pt-1 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Electrolyte State</span>
                <span className="text-xs text-slate-500">Test conductivity</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPhysicalState('solid');
                    setActiveGasTest(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    physicalState === 'solid'
                      ? 'bg-amber-50 border-amber-500 text-amber-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Solid Lattice (s)
                </button>
                <button
                  type="button"
                  onClick={() => setPhysicalState(experiment.mode)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    physicalState === experiment.mode
                      ? 'bg-[#0F4C81]/10 border-[#0F4C81] text-[#0F4C81]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {experiment.mode === 'molten' ? 'Molten Liquid (l)' : 'Aqueous Solution (aq)'}
                </button>
              </div>
            </div>

            {/* Voltage Slider */}
            <div className="space-y-2 pt-1 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <label htmlFor="dc-voltage-slider" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#0F4C81]" />
                  DC Power Voltage
                </label>
                <span className="text-xs font-mono font-semibold tabular-nums text-slate-900">
                  {voltage} V
                </span>
              </div>
              <input
                id="dc-voltage-slider"
                type="range"
                min={2}
                max={12}
                step={2}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-[#0F4C81] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>2 V</span>
                <span>6 V</span>
                <span>12 V</span>
              </div>
            </div>
          </div>

          {/* Salt Library Selector */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                {modeFilter === 'molten' ? 'Molten Compounds' : 'Aqueous Salt Solutions'}
              </h2>
              <span className="text-xs text-slate-500">
                {filteredExperiments.length} experiments
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredExperiments.map((item) => {
                const isSelected = item.id === experiment.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectExperiment(item.id)}
                    className={`w-full text-left px-5 py-3.5 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F4C81]/[0.06] text-slate-900'
                        : 'bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-semibold truncate ${
                            isSelected ? 'text-[#0F4C81]' : 'text-slate-900'
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                        <ChemFormula text={item.formula} />
                        {item.aqaRequiredPractical && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#0F4C81] font-medium">Required Practical</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-500 shrink-0">
                      <ChemFormula text={item.cation.formula} />,{' '}
                      <ChemFormula text={item.anion.formula} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bite-sized AQA Exam Note */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1.5">
            <h3 className="text-xs font-bold text-slate-900">AQA Examiner Note</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{experiment.examTip}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
