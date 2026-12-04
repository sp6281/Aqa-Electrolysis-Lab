import { useEffect, useState } from 'react';
import { Pause, Play, ZoomOut } from 'lucide-react';
import type { ElectrodeMechanism } from '../chemistry/microscope';
import { ChemFormula } from './ChemFormula';

interface ElectrodeZoomViewProps {
  mechanism: ElectrodeMechanism;
  isActive: boolean;
  depositProgress?: number;
  onExitZoom: () => void;
}

export function ElectrodeZoomView({
  mechanism,
  isActive,
  depositProgress = 35,
  onExitZoom,
}: ElectrodeZoomViewProps) {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [autoCycle, setAutoCycle] = useState<boolean>(true);

  // Reset to stage 1 when mechanism changes
  useEffect(() => {
    setStage(1);
  }, [mechanism.kind, mechanism.reactingIonSymbol, mechanism.productName]);

  // Smoothly cycle Stage 1 -> 2 -> 3 when powered & autoCycle enabled
  useEffect(() => {
    if (!isActive || !autoCycle) return;
    const id = window.setInterval(() => {
      setStage((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)));
    }, 2400);
    return () => window.clearInterval(id);
  }, [isActive, autoCycle]);

  const currentStep = mechanism.steps[stage - 1];
  const isCathode = mechanism.side === 'cathode';
  const accentColor = isCathode ? '#0284C7' : '#DC2626';

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 overflow-hidden"
      data-testid="electrode-microscope-stage"
      data-electrode={mechanism.side}
      data-stage={stage}
    >
      {/* Top Microscope Header Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span style={{ color: accentColor }}>{mechanism.electrodeLabel}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-600">{mechanism.processLabel}</span>
          </div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">
            Atomic Zoom:{' '}
            <ChemFormula text={mechanism.halfEquation} className="text-slate-900" />
            {mechanism.secondaryReaction && (
              <span className="text-amber-800 ml-2">
                then <ChemFormula text={mechanism.secondaryReaction} />
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoCycle ? 'Pause Steps' : 'Auto-Play'}
          </button>
          <button
            type="button"
            onClick={onExitZoom}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
            Back to Full Cell
          </button>
        </div>
      </div>

      {/* Atomic Microscope Canvas */}
      <div className="bg-[#F8FAFC] p-2 sm:p-3">
        <svg
          viewBox="0 0 720 340"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Atomic zoom diagram of ${mechanism.electrodeLabel} showing ${currentStep.title}`}
        >
          <defs>
            <pattern
              id="graphiteHex"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="14" cy="14" r="5" fill="#475569" fillOpacity="0.45" />
              <line x1="0" y1="14" x2="28" y2="14" stroke="#334155" strokeWidth="1" opacity="0.5" />
              <line x1="14" y1="0" x2="14" y2="28" stroke="#334155" strokeWidth="1" opacity="0.5" />
            </pattern>
          </defs>

          {/* Electrolyte Background */}
          <rect x="0" y="0" width="720" height="340" fill="#F0F9FF" fillOpacity="0.65" />

          {/* Subtle Microscope Reticle Ring */}
          <circle
            cx="360"
            cy="170"
            r="152"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {/* ==================== ELECTRODE SOLID WALL ==================== */}
          {isCathode ? (
            <g>
              {/* Graphite Cathode on LEFT */}
              <rect x="0" y="0" width="176" height="340" fill="#1E293B" />
              <rect x="0" y="0" width="176" height="340" fill="url(#graphiteHex)" />
              <line x1="176" y1="0" x2="176" y2="340" stroke="#0284C7" strokeWidth="4" />
              <rect x="16" y="18" width="144" height="44" rx="6" fill="#0F172A" stroke="#0284C7" />
              <text x="88" y="37" textAnchor="middle" className="text-[12px] font-bold fill-sky-300">
                Cathode (−)
              </text>
              <text x="88" y="53" textAnchor="middle" className="text-[10px] font-mono fill-slate-300">
                Supplies e⁻ ↓
              </text>

              {/* Free electrons inside graphite cathode */}
              {[95, 155, 215, 275].map((y, idx) => (
                <g key={`ce-${idx}`}>
                  <circle cx="132" cy={y} r="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
                  <text x="132" y={y + 4} textAnchor="middle" className="text-[10px] font-mono font-bold fill-amber-950">
                    e⁻
                  </text>
                </g>
              ))}
            </g>
          ) : (
            <g>
              {/* Graphite Anode on RIGHT */}
              <rect x="544" y="0" width="176" height="340" fill="#1E293B" />
              <rect x="544" y="0" width="176" height="340" fill="url(#graphiteHex)" />
              <line x1="544" y1="0" x2="544" y2="340" stroke="#DC2626" strokeWidth="4" />
              <rect x="560" y="18" width="144" height="44" rx="6" fill="#0F172A" stroke="#DC2626" />
              <text x="632" y="37" textAnchor="middle" className="text-[12px] font-bold fill-red-300">
                Anode (+)
              </text>
              <text x="632" y="53" textAnchor="middle" className="text-[10px] font-mono fill-slate-300">
                Removes e⁻ ↑
              </text>

              {/* Surface Carbon atoms explicitly shown for Aluminium Anode burn-away */}
              {mechanism.kind === 'aluminium-anode' &&
                [95, 165, 235, 295].map((y, idx) => {
                  const isReactedCarbon = idx === 1 && stage === 3;
                  return (
                    <g key={`c-atom-${idx}`} opacity={isReactedCarbon ? 0.25 : 1}>
                      <circle
                        cx="556"
                        cy={y}
                        r="16"
                        fill="#334155"
                        stroke="#94A3B8"
                        strokeWidth="1.5"
                        strokeDasharray={isReactedCarbon ? '3 2' : undefined}
                      />
                      <text
                        x="556"
                        y={y + 4}
                        textAnchor="middle"
                        className="text-[11px] font-mono font-bold fill-white"
                      >
                        C
                      </text>
                    </g>
                  );
                })}
            </g>
          )}

          {/* ==================== STAGE-SPECIFIC ATOMIC CHEMISTRY ==================== */}
          {renderMechanismScene(mechanism, stage, depositProgress)}

          {/* ==================== SPECTATOR ION CALLOUT (AQUEOUS) ==================== */}
          {mechanism.spectatorIonSymbol && (
            <g transform={isCathode ? 'translate(545, 250)' : 'translate(36, 250)'}>
              <rect
                x="0"
                y="0"
                width="148"
                height="66"
                rx="8"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke="#CBD5E1"
                strokeDasharray="4 3"
              />
              <circle cx="24" cy="24" r="14" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.4" />
              <text
                x="24"
                y="28"
                textAnchor="middle"
                className="text-[9.5px] font-mono font-bold fill-slate-700"
              >
                {mechanism.spectatorIonSymbol}
              </text>
              <text x="46" y="21" className="text-[10px] font-bold fill-slate-700">
                Spectator Ion
              </text>
              <text x="46" y="34" className="text-[9px] fill-slate-500">
                Not discharged
              </text>
              <text x="10" y="54" className="text-[8.8px] font-medium fill-slate-600">
                Stays in electrolyte
              </text>
            </g>
          )}

          {/* Stage badge bottom corner */}
          <g transform="translate(230, 294)">
            <rect x="0" y="0" width="260" height="30" rx="6" fill="#0F172A" fillOpacity="0.9" />
            <text
              x="130"
              y="19"
              textAnchor="middle"
              className="text-[11.5px] font-mono font-semibold fill-white"
            >
              {currentStep.equationBadge}
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive 3-Step Storyboard Bar */}
      <div className="p-4 border-t border-slate-200 bg-white space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="group" aria-label="Reaction steps">
          {mechanism.steps.map((step) => {
            const active = stage === step.stepNumber;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setStage(step.stepNumber);
                  setAutoCycle(false);
                }}
                className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F4C81]/[0.07] border-[#0F4C81] text-slate-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`text-xs font-bold ${
                    active ? 'text-[#0F4C81]' : 'text-slate-800'
                  }`}
                >
                  {step.title}
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                  {step.equationBadge}
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-slate-700 leading-relaxed px-1">{currentStep.summary}</p>
      </div>
    </div>
  );
}

function renderMechanismScene(
  mechanism: ElectrodeMechanism,
  stage: 1 | 2 | 3,
  depositProgress: number
) {
  switch (mechanism.kind) {
    case 'cathode-hydrogen':
      return renderCathodeDiatomicGas(mechanism, stage);
    case 'cathode-metal':
    case 'aluminium-cathode':
      return renderCathodeMetal(mechanism, stage, depositProgress);
    case 'anode-halide':
      return renderAnodeHalide(mechanism, stage);
    case 'anode-hydroxide':
      return renderAnodeHydroxide(mechanism, stage);
    case 'aluminium-anode':
      return renderAluminiumAnode(mechanism, stage);
  }
}

/* ==================== 1. CATHODE DIATOMIC GAS (2H⁺ + 2e⁻ → H₂) ==================== */
function renderCathodeDiatomicGas(m: ElectrodeMechanism, stage: 1 | 2 | 3) {
  const ionX = stage === 1 ? 390 : 226;
  return (
    <g>
      {stage < 3 && (
        <>
          {/* Two H+ ions approaching or touching cathode */}
          {[126, 206].map((y, i) => (
            <g key={`h-ion-${i}`}>
              {stage === 1 && (
                <path
                  d={`M ${ionX - 30} ${y} L 240 ${y}`}
                  stroke="#0284C7"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              <circle
                cx={ionX}
                cy={y}
                r="24"
                fill={stage === 2 ? '#E0F2FE' : m.ionFillColor}
                stroke={m.ionStrokeColor}
                strokeWidth="2.2"
              />
              <text
                x={ionX}
                y={y + 5}
                textAnchor="middle"
                className="text-[14px] font-mono font-bold fill-sky-950"
              >
                {stage === 2 ? m.atomSymbol : m.reactingIonSymbol}
              </text>

              {/* Electron jumping from Cathode into each ion at Stage 2 */}
              {stage === 2 && (
                <g>
                  <line x1="150" y1={y} x2={ionX - 28} y2={y} stroke="#CA8A04" strokeWidth="2.5" />
                  <polygon points={`${ionX - 24},${y} ${ionX - 34},${y - 5} ${ionX - 34},${y + 5}`} fill="#CA8A04" />
                  <circle cx="188" cy={y} r="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
                  <text x="188" y={y + 4} textAnchor="middle" className="text-[10px] font-mono font-bold fill-amber-950">
                    e⁻
                  </text>
                </g>
              )}
            </g>
          ))}
        </>
      )}

      {/* Stage 3: Two neutral H atoms join covalently into H2 gas molecule rising up */}
      {stage === 3 && (
        <g>
          {/* Rising gas bubble envelope */}
          <circle
            cx="330"
            cy="132"
            r="64"
            fill="#E0F2FE"
            fillOpacity="0.65"
            stroke="#0284C7"
            strokeWidth="2"
          />
          {/* Shared covalent bond */}
          <line x1="306" y1="132" x2="354" y2="132" stroke="#0369A1" strokeWidth="5" />
          <circle cx="300" cy="132" r="24" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <circle cx="360" cy="132" r="24" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="300" y="137" textAnchor="middle" className="text-[15px] font-mono font-bold fill-white">
            H
          </text>
          <text x="360" y="137" textAnchor="middle" className="text-[15px] font-mono font-bold fill-white">
            H
          </text>

          {/* Upward gas arrow + gas name callout */}
          <path d="M 330 62 L 330 24" stroke="#0284C7" strokeWidth="3" />
          <polygon points="330,16 322,30 338,30" fill="#0284C7" />
          <rect x="414" y="106" width="164" height="46" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="496" y="126" textAnchor="middle" className="text-[12px] font-bold fill-slate-900">
            {m.gasRisingLabel} ↑
          </text>
          <text x="496" y="142" textAnchor="middle" className="text-[10px] font-mono fill-sky-700">
            Covalent H—H molecule
          </text>
        </g>
      )}
    </g>
  );
}

/* ==================== 2. CATHODE METAL PLATING / REDUCTION ==================== */
function renderCathodeMetal(
  m: ElectrodeMechanism,
  stage: 1 | 2 | 3,
  depositProgress: number
) {
  // Progressive atomic layers building outward from cathode edge (x=196 -> 232 -> 268)
  const layersBuilt = depositProgress >= 68 ? 3 : depositProgress >= 32 ? 2 : 1;
  const activeFrontX = 196 + (layersBuilt - 1) * 34;
  const ionX = stage === 1 ? 445 : stage === 2 ? activeFrontX + 46 : activeFrontX;
  const eCount = m.electronsTransferred;

  return (
    <g>
      {/* Layer 1: Inner metal atoms bonded directly to graphite cathode */}
      {[74, 122, 218, 266].map((y, idx) => (
        <g key={`plate-l1-${idx}`}>
          <circle cx="196" cy={y} r="19" fill={m.productColor} stroke="#334155" strokeWidth="1.5" />
          <text x="196" y={y + 4} textAnchor="middle" className="text-[11px] font-mono font-bold fill-white">
            {m.atomSymbol}
          </text>
        </g>
      ))}

      {/* Layer 2: Builds up as depositProgress reaches >= 32% */}
      {layersBuilt >= 2 &&
        [98, 146, 194, 242].map((y, idx) => (
          <g key={`plate-l2-${idx}`}>
            <circle cx="230" cy={y} r="19" fill={m.productColor} stroke="#334155" strokeWidth="1.5" />
            <text x="230" y={y + 4} textAnchor="middle" className="text-[11px] font-mono font-bold fill-white">
              {m.atomSymbol}
            </text>
          </g>
        ))}

      {/* Layer 3: Thick metallic coat as depositProgress reaches >= 68% */}
      {layersBuilt >= 3 &&
        [122, 218].map((y, idx) => (
          <g key={`plate-l3-${idx}`}>
            <circle cx="264" cy={y} r="19" fill={m.productColor} stroke="#334155" strokeWidth="1.5" />
            <text x="264" y={y + 4} textAnchor="middle" className="text-[11px] font-mono font-bold fill-white">
              {m.atomSymbol}
            </text>
          </g>
        ))}

      {/* Active reacting metal ion depositing onto the growing outer layer */}
      {stage === 1 && (
        <path
          d={`M 412 170 L ${activeFrontX + 34} 170`}
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
      )}

      <circle
        cx={ionX}
        cy="170"
        r={stage === 3 ? 20 : 25}
        fill={stage === 3 ? m.productColor : m.ionFillColor}
        stroke={stage === 3 ? '#1E293B' : m.ionStrokeColor}
        strokeWidth="2.2"
      />
      <text
        x={ionX}
        y="175"
        textAnchor="middle"
        className={`text-[13px] font-mono font-bold ${stage === 3 ? 'fill-white' : 'fill-sky-950'}`}
      >
        {stage === 3 ? m.atomSymbol : m.reactingIonSymbol}
      </text>

      {/* Electrons conducting through metal layer from cathode into incoming cation */}
      {stage === 2 &&
        Array.from({ length: eCount }).map((_, idx) => {
          const ey = 170 + (idx - (eCount - 1) / 2) * 26;
          return (
            <g key={`me-${idx}`}>
              <line x1="150" y1={ey} x2={ionX - 28} y2={ey} stroke="#CA8A04" strokeWidth="2.2" />
              <circle cx={activeFrontX + 12} cy={ey} r="10.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.4" />
              <text x={activeFrontX + 12} y={ey + 3.5} textAnchor="middle" className="text-[9px] font-mono font-bold fill-amber-950">
                e⁻
              </text>
            </g>
          );
        })}

      {/* Label showing growing metallic layers */}
      {stage === 3 && (
        <g transform="translate(322, 144)">
          <rect x="0" y="0" width="218" height="54" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="109" y="22" textAnchor="middle" className="text-[12px] font-bold fill-slate-900">
            {m.productName} metal ({m.atomSymbol})
          </text>
          <text x="109" y="39" textAnchor="middle" className="text-[10.5px] fill-slate-600">
            Layer {layersBuilt} of 3 building ({Math.round(depositProgress)}%)
          </text>
        </g>
      )}
    </g>
  );
}

/* ==================== 3. ANODE HALIDE OXIDATION (2X⁻ → X₂ + 2e⁻) ==================== */
function renderAnodeHalide(m: ElectrodeMechanism, stage: 1 | 2 | 3) {
  const ionX = stage === 1 ? 330 : 494;
  return (
    <g>
      {stage < 3 &&
        [126, 206].map((y, i) => (
          <g key={`x-ion-${i}`}>
            {stage === 1 && (
              <path
                d={`M ${ionX + 30} ${y} L 480 ${y}`}
                stroke="#DC2626"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            )}
            <circle
              cx={ionX}
              cy={y}
              r="24"
              fill={stage === 2 ? '#FEF2F2' : m.ionFillColor}
              stroke={m.ionStrokeColor}
              strokeWidth="2.2"
            />
            <text
              x={ionX}
              y={y + 5}
              textAnchor="middle"
              className="text-[14px] font-mono font-bold fill-red-950"
            >
              {stage === 2 ? m.atomSymbol : m.reactingIonSymbol}
            </text>

            {/* Electrons stripped into positive Anode at Stage 2 */}
            {stage === 2 && (
              <g>
                <line x1={ionX + 26} y1={y} x2="588" y2={y} stroke="#CA8A04" strokeWidth="2.5" />
                <polygon points={`592,${y} 582,${y - 5} 582,${y + 5}`} fill="#CA8A04" />
                <circle cx="554" cy={y} r="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
                <text x="554" y={y + 4} textAnchor="middle" className="text-[10px] font-mono font-bold fill-amber-950">
                  e⁻
                </text>
              </g>
            )}
          </g>
        ))}

      {/* Stage 3: Two neutral halogen atoms combine into diatomic X2 gas rising */}
      {stage === 3 && (
        <g>
          <circle
            cx="390"
            cy="132"
            r="64"
            fill={m.productColor}
            fillOpacity="0.2"
            stroke={m.productColor}
            strokeWidth="2"
          />
          <line x1="366" y1="132" x2="414" y2="132" stroke="#334155" strokeWidth="5" />
          <circle cx="360" cy="132" r="24" fill={m.productColor} stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="420" cy="132" r="24" fill={m.productColor} stroke="#1E293B" strokeWidth="1.8" />
          <text x="360" y="137" textAnchor="middle" className="text-[14px] font-mono font-bold fill-white">
            {m.atomSymbol}
          </text>
          <text x="420" y="137" textAnchor="middle" className="text-[14px] font-mono font-bold fill-white">
            {m.atomSymbol}
          </text>

          <path d="M 390 62 L 390 24" stroke="#DC2626" strokeWidth="3" />
          <polygon points="390,16 382,30 398,30" fill="#DC2626" />

          <rect x="114" y="106" width="186" height="46" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
          <text x="207" y="126" textAnchor="middle" className="text-[12px] font-bold fill-slate-900">
            {m.gasRisingLabel} ↑
          </text>
          <text x="207" y="142" textAnchor="middle" className="text-[10px] font-mono fill-red-700">
            Covalent {m.atomSymbol}—{m.atomSymbol} molecule
          </text>
        </g>
      )}
    </g>
  );
}

/* ==================== 4. ANODE HYDROXIDE OXIDATION (4OH⁻ → O₂ + 2H₂O + 4e⁻) ==================== */
function renderAnodeHydroxide(m: ElectrodeMechanism, stage: 1 | 2 | 3) {
  const ionX = stage === 1 ? 336 : 494;
  return (
    <g>
      {stage < 3 &&
        [76, 134, 192, 250].map((y, idx) => (
          <g key={`oh-${idx}`}>
            {stage === 1 && (
              <path
                d={`M ${ionX + 28} ${y} L 480 ${y}`}
                stroke="#DC2626"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
            )}
            <circle cx={ionX} cy={y} r="21" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <text x={ionX} y={y + 4} textAnchor="middle" className="text-[11px] font-mono font-bold fill-red-950">
              {stage === 2 ? 'OH' : 'OH⁻'}
            </text>
            {stage === 2 && (
              <g>
                <line x1={ionX + 23} y1={y} x2="588" y2={y} stroke="#CA8A04" strokeWidth="2" />
                <circle cx="556" cy={y} r="10.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.3" />
                <text x="556" y={y + 3.5} textAnchor="middle" className="text-[9px] font-mono font-bold fill-amber-950">
                  e⁻
                </text>
              </g>
            )}
          </g>
        ))}

      {/* Stage 3: One O2 molecule rising + Two H2O molecules remaining in electrolyte */}
      {stage === 3 && (
        <g>
          {/* O2 rising molecule */}
          <circle cx="390" cy="108" r="56" fill="#DBEAFE" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2" />
          <line x1="366" y1="104" x2="414" y2="104" stroke="#1D4ED8" strokeWidth="3.5" />
          <line x1="366" y1="112" x2="414" y2="112" stroke="#1D4ED8" strokeWidth="3.5" />
          <circle cx="364" cy="108" r="20" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <circle cx="416" cy="108" r="20" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <text x="364" y="113" textAnchor="middle" className="text-[13px] font-mono font-bold fill-white">O</text>
          <text x="416" y="113" textAnchor="middle" className="text-[13px] font-mono font-bold fill-white">O</text>

          <path d="M 390 48 L 390 18" stroke="#2563EB" strokeWidth="3" />
          <polygon points="390,10 383,22 397,22" fill="#2563EB" />

          <rect x="134" y="84" width="174" height="46" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="221" y="104" textAnchor="middle" className="text-[12px] font-bold fill-slate-900">
            {m.gasRisingLabel} ↑
          </text>
          <text x="221" y="120" textAnchor="middle" className="text-[10px] font-mono fill-blue-700">
            Double bond O=O gas
          </text>

          {/* 2 H2O molecules formed */}
          {[320, 445].map((wx, idx) => (
            <g key={`h2o-${idx}`} transform={`translate(${wx}, 224)`}>
              <circle cx="0" cy="0" r="15" fill="#EF4444" stroke="#991B1B" strokeWidth="1.4" />
              <circle cx="-18" cy="12" r="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.3" />
              <circle cx="18" cy="12" r="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.3" />
              <text x="0" y="4" textAnchor="middle" className="text-[10px] font-mono font-bold fill-white">O</text>
              <text x="-18" y="15" textAnchor="middle" className="text-[8.5px] font-mono font-bold fill-white">H</text>
              <text x="18" y="15" textAnchor="middle" className="text-[8.5px] font-mono font-bold fill-white">H</text>
              <text x="0" y="38" textAnchor="middle" className="text-[10px] font-mono font-semibold fill-slate-600">
                H₂O(l)
              </text>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/* ==================== 5. ALUMINIUM CARBON ANODE BURN-AWAY (2O²⁻ → O₂ + 4e⁻; C + O₂ → CO₂) ==================== */
function renderAluminiumAnode(_m: ElectrodeMechanism, stage: 1 | 2 | 3) {
  const ionX = stage === 1 ? 320 : 488;
  return (
    <g>
      {stage < 3 &&
        [128, 204].map((y, idx) => (
          <g key={`o2m-${idx}`}>
            {stage === 1 && (
              <path d={`M ${ionX + 30} ${y} L 474 ${y}`} stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 4" />
            )}
            <circle cx={ionX} cy={y} r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
            <text x={ionX} y={y + 5} textAnchor="middle" className="text-[13px] font-mono font-bold fill-red-950">
              {stage === 2 ? 'O' : 'O²⁻'}
            </text>
            {stage === 2 && (
              <g>
                <line x1={ionX + 26} y1={y} x2="594" y2={y} stroke="#CA8A04" strokeWidth="2.4" />
                <circle cx="556" cy={y - 10} r="10.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.3" />
                <circle cx="556" cy={y + 12} r="10.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.3" />
                <text x="556" y={y - 6.5} textAnchor="middle" className="text-[8.5px] font-mono font-bold fill-amber-950">e⁻</text>
                <text x="556" y={y + 15.5} textAnchor="middle" className="text-[8.5px] font-mono font-bold fill-amber-950">e⁻</text>
              </g>
            )}
          </g>
        ))}

      {/* Stage 3: Carbon atom pulled off graphite anode + O2 -> CO2 rising */}
      {stage === 3 && (
        <g>
          <circle cx="385" cy="144" r="68" fill="#E2E8F0" fillOpacity="0.7" stroke="#475569" strokeWidth="2" />
          {/* O=C=O linear molecule */}
          <line x1="340" y1="140" x2="430" y2="140" stroke="#1E293B" strokeWidth="3.5" />
          <line x1="340" y1="148" x2="430" y2="148" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="338" cy="144" r="19" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <circle cx="385" cy="144" r="21" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="432" cy="144" r="19" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <text x="338" y="149" textAnchor="middle" className="text-[13px] font-mono font-bold fill-white">O</text>
          <text x="385" y="149" textAnchor="middle" className="text-[13px] font-mono font-bold fill-white">C</text>
          <text x="432" y="149" textAnchor="middle" className="text-[13px] font-mono font-bold fill-white">O</text>

          <path d="M 385 70 L 385 28" stroke="#475569" strokeWidth="3" />
          <polygon points="385,18 377,32 393,32" fill="#475569" />

          <rect x="64" y="114" width="224" height="58" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="176" y="135" textAnchor="middle" className="text-[12px] font-bold fill-amber-950">
            Carbon dioxide gas (CO₂) ↑
          </text>
          <text x="176" y="151" textAnchor="middle" className="text-[10px] fill-amber-900">
            Carbon atom stripped from anode block
          </text>
          <text x="176" y="164" textAnchor="middle" className="text-[9.5px] font-mono fill-amber-800">
            Anode wears away over time
          </text>
        </g>
      )}
    </g>
  );
}
