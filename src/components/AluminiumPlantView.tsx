import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Flame,
  Layers,
  Microscope,
  Play,
  RefreshCw,
  RotateCcw,
  Square,
  Thermometer,
} from 'lucide-react';
import {
  CRYOLITE_MIXTURE_MP_C,
  PURE_ALUMINA_MP_C,
  createInitialAluminiumState,
  evaluateFurnaceState,
  replaceCarbonAnodes,
  stepAluminiumCell,
  tapMoltenAluminium,
} from '../chemistry/aluminium';
import {
  getAluminiumElectrodeMechanism,
  type ElectrodeSide,
} from '../chemistry/microscope';
import type { AluminiumFurnaceState } from '../chemistry/types';
import { ChemFormula } from './ChemFormula';
import { ElectrodeZoomView } from './ElectrodeZoomSVG';

export function AluminiumPlantView() {
  const [furnace, setFurnace] = useState<AluminiumFurnaceState>(createInitialAluminiumState);
  const [zoomTarget, setZoomTarget] = useState<ElectrodeSide | null>(null);
  const evaluation = evaluateFurnaceState(furnace);
  const activeMechanism = zoomTarget ? getAluminiumElectrodeMechanism(zoomTarget) : null;

  // Smooth simulation loop while conducting (steps every 450ms for readable visual wear)
  useEffect(() => {
    if (!evaluation.isConducting) return;
    const timer = window.setInterval(() => {
      setFurnace((prev) => stepAluminiumCell(prev, 0.35));
    }, 450);
    return () => window.clearInterval(timer);
  }, [evaluation.isConducting]);

  const handleToggleCryolite = (useCryolite: boolean) => {
    setFurnace((prev) => ({
      ...prev,
      hasCryolite: useCryolite,
    }));
  };

  const handleTemperatureChange = (tempC: number) => {
    setFurnace((prev) => ({
      ...prev,
      temperatureC: tempC,
    }));
  };

  const handleTogglePower = () => {
    setFurnace((prev) => ({
      ...prev,
      isPowerOn: !prev.isPowerOn,
    }));
  };

  const handleReplaceAnodes = () => {
    setFurnace((prev) => replaceCarbonAnodes(prev));
  };

  const handleTapAluminium = () => {
    setFurnace((prev) => tapMoltenAluminium(prev));
  };

  const handleReset = () => {
    setFurnace(createInitialAluminiumState());
  };

  // Visual height of submerged carbon anode blocks proportional to remaining mass (18% - 100%)
  const anodeSubmergedHeight = Math.round(30 + (furnace.anodeMassPercent / 100) * 112);
  const moltenAlHeight = Math.round(14 + (furnace.moltenAlDepthPercent / 100) * 52);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            AQA GCSE Chemistry 4.4.3.3 · Extraction of Aluminium from Bauxite (Al₂O₃)
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Aluminium Oxide in Cryolite
          </h1>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-600">
          <span>
            Melting Point:{' '}
            <strong className="text-slate-900 tabular-nums">{evaluation.meltingPointC} °C</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Furnace:{' '}
            <strong className="text-slate-900 tabular-nums">{furnace.temperatureC} °C</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Carbon Anode Mass:{' '}
            <strong
              className={`tabular-nums ${
                evaluation.anodeNeedsReplacement ? 'text-[#DC2626]' : 'text-slate-900'
              }`}
            >
              {Math.round(furnace.anodeMassPercent)}%
            </strong>
          </span>
        </div>
      </div>

      {/* Main Two-Zone Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT ZONE: Industrial Hall-Heroult Tank SVG + Chemical Equations */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-5">
          {/* Microscope Zoom Bar for Aluminium Tank */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
              <Microscope className="w-3.5 h-3.5 text-[#0F4C81]" />
              Inspect Electrode Chemistry
            </span>
            <div
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Aluminium cell zoom"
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
                Full Tank
              </button>
              <button
                type="button"
                onClick={() => setZoomTarget('cathode')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  zoomTarget === 'cathode'
                    ? 'bg-[#0284C7] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Zoom: Cathode (−)
              </button>
              <button
                type="button"
                onClick={() => setZoomTarget('anode')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  zoomTarget === 'anode'
                    ? 'bg-[#DC2626] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Zoom: Carbon Anode (+)
              </button>
            </div>
          </div>

          {zoomTarget && activeMechanism ? (
            <ElectrodeZoomView
              mechanism={activeMechanism}
              isActive={evaluation.isConducting || true}
              depositProgress={furnace.moltenAlDepthPercent}
              onExitZoom={() => setZoomTarget(null)}
            />
          ) : (
            <div
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              data-testid="aluminium-cell-stage"
              data-cryolite={furnace.hasCryolite ? 'true' : 'false'}
              data-conducting={evaluation.isConducting ? 'true' : 'false'}
            >
            <svg
              viewBox="0 0 720 440"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Industrial electrolysis cell for aluminium oxide dissolved in molten cryolite"
            >
              {/* Lab backdrop */}
              <rect x="0" y="0" width="720" height="440" fill="#F8FAFC" />

              {/* Top Positive Busbar (+) connecting suspended Carbon Anodes */}
              <rect x="148" y="34" width="424" height="22" rx="4" fill="#DC2626" />
              <text
                x="360"
                y="49"
                textAnchor="middle"
                className="text-[11px] font-bold fill-white"
              >
                Positive DC Busbar (+) — Suspended Graphite Anodes
              </text>

              {/* Outer Steel Case */}
              <rect x="96" y="156" width="528" height="232" rx="8" fill="#64748B" stroke="#334155" strokeWidth="2" />
              {/* Carbon-Lined Negative Cathode Shell */}
              <rect x="114" y="168" width="492" height="202" rx="4" fill="#1E293B" />

              {/* Interior Electrolyte Cavity */}
              <rect
                x="138"
                y="174"
                width="444"
                height="172"
                fill={evaluation.isMolten ? '#FED7AA' : '#E2E8F0'}
              />

              {/* Frozen solid chunks pattern when NOT molten */}
              {!evaluation.isMolten && (
                <g>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <polygon
                      key={`chunk-${i}`}
                      points={`${158 + i * 70},290 ${182 + i * 70},248 ${212 + i * 70},284 ${194 + i * 70},330`}
                      fill="#CBD5E1"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />
                  ))}
                  <rect x="210" y="252" width="300" height="32" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
                  <text
                    x="360"
                    y="272"
                    textAnchor="middle"
                    className="text-[12px] font-bold fill-amber-900"
                  >
                    Solid Al₂O₃ — Below {evaluation.meltingPointC} °C Melting Point
                  </text>
                </g>
              )}

              {/* Molten Bath Glow & Ion Movement when Molten */}
              {evaluation.isMolten && (
                <g>
                  {/* Molten Al2O3 + Cryolite bath surface shimmer */}
                  <rect
                    x="138"
                    y="188"
                    width="444"
                    height="158"
                    fill={furnace.hasCryolite ? '#FB923C' : '#F97316'}
                    fillOpacity={furnace.hasCryolite ? '0.45' : '0.68'}
                  />
                  {/* Molten Aluminium Pool at bottom (Cathode) */}
                  <rect
                    x="138"
                    y={346 - moltenAlHeight}
                    width="444"
                    height={moltenAlHeight}
                    fill="#94A3B8"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x="360"
                    y={346 - moltenAlHeight / 2 + 4}
                    textAnchor="middle"
                    className="text-[11px] font-bold fill-slate-900"
                  >
                    Molten Aluminium Layer, Al(l) — {furnace.alProducedKg.toFixed(1)} kg
                  </text>

                  {/* Active Ion indicators inside bath */}
                  {evaluation.isConducting && (
                    <g>
                      {[
                        { x: 205, y: 274, label: 'Al³⁺', down: true },
                        { x: 360, y: 278, label: 'Al³⁺', down: true },
                        { x: 515, y: 274, label: 'Al³⁺', down: true },
                      ].map((ion, idx) => (
                        <g key={`al-ion-${idx}`}>
                          <circle cx={ion.x} cy={ion.y} r="14" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.4" />
                          <text x={ion.x} y={ion.y + 4} textAnchor="middle" className="text-[9.5px] font-mono font-bold fill-sky-900">
                            {ion.label}
                          </text>
                          <text x={ion.x + 20} y={ion.y + 4} className="text-[11px] font-bold fill-sky-800">
                            ↓
                          </text>
                        </g>
                      ))}
                      {[
                        { x: 280, y: 256, label: 'O²⁻' },
                        { x: 440, y: 256, label: 'O²⁻' },
                      ].map((ion, idx) => (
                        <g key={`o-ion-${idx}`}>
                          <circle cx={ion.x} cy={ion.y} r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
                          <text x={ion.x} y={ion.y + 4} textAnchor="middle" className="text-[9.5px] font-mono font-bold fill-red-900">
                            {ion.label}
                          </text>
                          <text x={ion.x + 20} y={ion.y + 4} className="text-[11px] font-bold fill-red-700">
                            ↑
                          </text>
                        </g>
                      ))}
                    </g>
                  )}
                </g>
              )}

              {/* 3 Suspended Carbon (Graphite) Anode Blocks that visibly burn away! */}
              {[210, 360, 510].map((cx, idx) => {
                // Narrow and shorten slightly as carbon burns away to CO2
                const widthScale = 0.62 + (furnace.anodeMassPercent / 100) * 0.38;
                const blockW = Math.round(68 * widthScale);
                const blockX = cx - blockW / 2;
                const blockTop = 104;
                const blockBottom = blockTop + anodeSubmergedHeight;

                return (
                  <g key={`anode-block-${idx}`}>
                    {/* Suspension steel rod */}
                    <rect x={cx - 5} y="56" width="10" height="52" fill="#475569" />
                    {/* Ghost outline showing original full anode size */}
                    <rect
                      x={cx - 34}
                      y={blockTop}
                      width="68"
                      height="142"
                      rx="3"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                    />
                    {/* Current carbon anode block */}
                    <rect
                      x={blockX}
                      y={blockTop}
                      width={blockW}
                      height={anodeSubmergedHeight}
                      rx="4"
                      fill="#1E293B"
                      stroke="#0F172A"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={blockTop + 22}
                      textAnchor="middle"
                      className="text-[10px] font-mono font-bold fill-red-300"
                    >
                      C (+)
                    </text>

                    {/* CO2 Gas Bubbles rising off burning carbon anode! */}
                    {evaluation.isConducting && (
                      <g>
                        <circle
                          cx={blockX - 6}
                          cy={blockBottom - 16}
                          r="5"
                          fill="#64748B"
                          fillOpacity="0.6"
                          className="animate-co2"
                          style={{ animationDelay: `${idx * 0.45}s` }}
                        />
                        <circle
                          cx={blockX + blockW + 6}
                          cy={blockBottom - 10}
                          r="6"
                          fill="#475569"
                          fillOpacity="0.55"
                          className="animate-co2"
                          style={{ animationDelay: `${idx * 0.45 + 0.7}s` }}
                        />
                        <text
                          x={cx + blockW / 2 + 12}
                          y={blockTop + 44}
                          className="text-[10px] font-mono font-bold fill-slate-600"
                        >
                          CO₂↑
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Molten Aluminium Tap Pipe on right */}
              <path d="M 582 326 L 672 326 L 672 348 L 582 348 Z" fill="#475569" />
              <rect x="630" y="294" width="76" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="668" y="310" textAnchor="middle" className="text-[10px] font-semibold fill-slate-800">
                Al Tap Outlet
              </text>

              {/* Cathode Negative Label at bottom */}
              <rect x="210" y="394" width="300" height="28" rx="6" fill="#0284C7" />
              <text
                x="360"
                y="412"
                textAnchor="middle"
                className="text-[11px] font-bold fill-white"
              >
                Carbon Lining = Negative Cathode (−) · Al³⁺ + 3e⁻ → Al
              </text>

              {/* Callout Legend Top Left */}
              <text x="16" y="24" className="text-[11px] font-medium fill-slate-500">
                Dashed outline shows original anode block size before burning to CO₂
              </text>

              {/* Named Rising Gas Banner when active */}
              {evaluation.isConducting && (
                <g transform="translate(534, 62)">
                  <rect x="0" y="0" width="174" height="32" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
                  <text x="87" y="14" textAnchor="middle" className="text-[9.5px] font-bold fill-amber-950">
                    ↑ Carbon dioxide gas (CO₂)
                  </text>
                  <text x="87" y="26" textAnchor="middle" className="text-[8.8px] font-mono fill-amber-800">
                    Formed as O₂ burns C anodes
                  </text>
                </g>
              )}
            </svg>
          </div>
          )}

          {/* Live Status Banner + Key Equations */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {evaluation.anodeNeedsReplacement && (
                  <AlertTriangle className="w-4 h-4 text-[#DC2626] shrink-0" />
                )}
                <h2 className="text-base font-bold text-slate-900">{evaluation.statusLabel}</h2>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                CO₂ released: {furnace.co2ProducedKg.toFixed(1)} kg
              </span>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">{evaluation.explanation}</p>

              {/* 3 Essential AQA Equations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#0284C7]">1. Cathode (−) Reduction</div>
                  <div className="text-sm font-semibold text-slate-900 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200/80">
                    <ChemFormula text="Al^3+ + 3e^- -> Al" />
                  </div>
                  <p className="text-xs text-slate-600">
                    Molten aluminium sinks to the bottom and is siphoned off.
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#DC2626]">2. Anode (+) Oxidation</div>
                  <div className="text-sm font-semibold text-slate-900 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200/80">
                    <ChemFormula text="2O^2- -> O2 + 4e^-" />
                  </div>
                  <p className="text-xs text-slate-600">
                    Oxide ions lose electrons at the positive carbon blocks.
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-800">3. Anode Burn-Away</div>
                  <div className="text-sm font-semibold text-slate-900 bg-amber-50/70 rounded-lg px-3 py-2 border border-amber-200">
                    <ChemFormula text="C(s) + O2(g) -> CO2(g)" />
                  </div>
                  <p className="text-xs text-slate-600">
                    Hot O₂ burns the graphite anodes away, so they must be replaced regularly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Cryolite Mixer, Temperature Control & Anode Maintenance */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-5">
          {/* Step 1: Cryolite Addition Control */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Furnace Controls</h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Cryolite Mixture Toggle */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#0F4C81]" />
                  Electrolyte Mixture
                </span>
                <span className="text-xs font-mono text-slate-500">
                  MP: {evaluation.meltingPointC} °C
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleCryolite(false)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    !furnace.hasCryolite
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-sm font-semibold">Pure Aluminium Oxide (Al₂O₃)</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      !furnace.hasCryolite ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    Melting point: {PURE_ALUMINA_MP_C} °C · Very high energy cost
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleCryolite(true)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    furnace.hasCryolite
                      ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-sm font-semibold">Al₂O₃ Dissolved in Molten Cryolite</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      furnace.hasCryolite ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    Melting point lowered to {CRYOLITE_MIXTURE_MP_C} °C · Saves energy
                  </div>
                </button>
              </div>
            </div>

            {/* Temperature Slider */}
            <div className="space-y-2 pt-3 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="furnace-temp-slider"
                  className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
                >
                  <Thermometer className="w-3.5 h-3.5 text-amber-600" />
                  Furnace Temperature
                </label>
                <span className="text-xs font-mono font-bold tabular-nums text-slate-900">
                  {furnace.temperatureC} °C
                </span>
              </div>

              <input
                id="furnace-temp-slider"
                type="range"
                min={600}
                max={2200}
                step={50}
                value={furnace.temperatureC}
                onChange={(e) => handleTemperatureChange(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>600 °C</span>
                <span>950 °C (Cryolite)</span>
                <span>2072 °C (Pure)</span>
              </div>

              {/* Relative Heating Energy Bar */}
              <div className="pt-2 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">Relative Heating Energy Cost</span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900">
                    {evaluation.relativeEnergyCostPercent}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-200 ${
                      evaluation.relativeEnergyCostPercent > 75
                        ? 'bg-[#DC2626]'
                        : 'bg-[#059669]'
                    }`}
                    style={{ width: `${Math.min(100, evaluation.relativeEnergyCostPercent)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Power Control */}
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <button
                type="button"
                onClick={handleTogglePower}
                disabled={!evaluation.isMolten || evaluation.anodeNeedsReplacement}
                className={`w-full py-3 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                  !evaluation.isMolten || evaluation.anodeNeedsReplacement
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : furnace.isPowerOn
                      ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white cursor-pointer'
                      : 'bg-[#0F4C81] hover:bg-[#0B3B66] text-white cursor-pointer'
                }`}
              >
                {furnace.isPowerOn ? (
                  <>
                    <Square className="w-4 h-4" />
                    Stop Electrolysis
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Electrolysis
                  </>
                )}
              </button>

              {!evaluation.isMolten && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex items-start gap-2">
                  <Flame className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Electrolyte is solid. Add cryolite or raise temperature to at least{' '}
                    {evaluation.meltingPointC} °C before starting current.
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Carbon Anode Wear & Maintenance Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Carbon Anode Wear</h3>
              <span className="text-xs font-mono font-semibold tabular-nums text-slate-700">
                {Math.round(furnace.anodeMassPercent)}% remaining
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  furnace.anodeMassPercent <= 30 ? 'bg-[#DC2626]' : 'bg-slate-800'
                }`}
                style={{ width: `${furnace.anodeMassPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleReplaceAnodes}
                disabled={furnace.anodeMassPercent >= 99}
                className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                  furnace.anodeMassPercent >= 99
                    ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-900 text-white cursor-pointer'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Replace Anodes
              </button>

              <button
                type="button"
                onClick={handleTapAluminium}
                disabled={furnace.moltenAlDepthPercent <= 15}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                  furnace.moltenAlDepthPercent <= 15
                    ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-white hover:bg-slate-50 border-slate-300 text-slate-800 cursor-pointer'
                }`}
              >
                Tap Molten Al
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-600 leading-relaxed">
              <div className="font-bold text-slate-900">Why is aluminium extraction expensive?</div>
              <p>
                1. Huge amounts of electrical energy are needed to melt the ore mixture and supply
                continuous high DC current.
              </p>
              <p>
                2. The positive carbon anodes continually react with oxygen to form CO₂ and must be
                regularly replaced.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
