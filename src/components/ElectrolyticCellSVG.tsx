import type {
  ElectrolyteExperiment,
  LabSimulationResult,
  PhysicalState,
} from '../chemistry/types';

interface ElectrolyticCellSVGProps {
  experiment: ElectrolyteExperiment;
  physicalState: PhysicalState;
  isPowerOn: boolean;
  voltage: number;
  simulation: LabSimulationResult;
  activeGasTest: 'cathode' | 'anode' | null;
}

function formatSvgIon(formula: string): string {
  return formula
    .replace(/\^2\+/g, '²⁺')
    .replace(/\^3\+/g, '³⁺')
    .replace(/\^\+/g, '⁺')
    .replace(/\^2-/g, '²⁻')
    .replace(/\^-/g, '⁻')
    .replace(/4/g, '₄')
    .replace(/3/g, '₃')
    .replace(/2/g, '₂');
}

export function ElectrolyticCellSVG({
  experiment,
  physicalState,
  isPowerOn,
  voltage,
  simulation,
  activeGasTest,
}: ElectrolyticCellSVGProps) {
  const isFlowing = simulation.canConduct && isPowerOn && voltage > 0;
  const isMolten = physicalState === 'molten';
  const isSolid = physicalState === 'solid';

  const cationLabel = formatSvgIon(experiment.cation.formula);
  const anionLabel = formatSvgIon(experiment.anion.formula);

  const cathodeProduct = simulation.cathodeOutcome;
  const anodeProduct = simulation.anodeOutcome;

  const animDuration = Math.max(0.55, 1.5 - voltage * 0.075);

  return (
    <div
      className="relative w-full bg-white rounded-xl border border-slate-200 overflow-hidden"
      data-testid="electrolytic-cell-stage"
      data-conducting={isFlowing ? 'true' : 'false'}
      data-state={physicalState}
    >
      <svg
        viewBox="0 0 720 460"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Interactive electrolytic cell diagram for ${experiment.name} (${physicalState})`}
      >
        <defs>
          <linearGradient id="graphiteGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="glassBeaker" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.55" />
            <stop offset="15%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="flameOuter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="65%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        {/* Subtle lab graph backdrop */}
        <rect x="0" y="0" width="720" height="460" fill="#F8FAFC" />
        <g stroke="#E2E8F0" strokeWidth="0.6" opacity="0.65">
          {[80, 160, 240, 320, 400, 480, 560, 640].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="460" />
          ))}
          {[75, 150, 225, 300, 375].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="720" y2={y} />
          ))}
        </g>

        {/* ==================== EXTERNAL CIRCUIT WIRES ==================== */}
        {/* Left wire: Power (-) to Cathode */}
        <path
          d="M 285 68 L 236 68 L 236 168"
          fill="none"
          stroke={isFlowing ? '#0284C7' : '#64748B'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right wire: Anode to Ammeter to Power (+) */}
        <path
          d="M 484 168 L 484 68 L 435 68"
          fill="none"
          stroke={isFlowing ? '#DC2626' : '#64748B'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated Electron Flow Overlay (Anode -> Power Supply -> Cathode) */}
        {isFlowing && (
          <>
            <path
              d="M 484 168 L 484 68 L 435 68"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2.5"
              strokeDasharray="6 18"
              className="animate-electron-flow"
              style={{ animationDuration: `${animDuration}s` }}
            />
            <path
              d="M 285 68 L 236 68 L 236 168"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2.5"
              strokeDasharray="6 18"
              className="animate-electron-flow"
              style={{ animationDuration: `${animDuration}s` }}
            />
            {/* Electron flow direction labels */}
            <g transform="translate(510, 102)">
              <rect x="-26" y="-12" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                className="text-[11px] font-mono font-semibold fill-slate-700"
              >
                e⁻ ↑
              </text>
            </g>
            <g transform="translate(208, 102)">
              <rect x="-26" y="-12" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                className="text-[11px] font-mono font-semibold fill-slate-700"
              >
                e⁻ ↓
              </text>
            </g>
          </>
        )}

        {/* ==================== DC POWER SUPPLY UNIT ==================== */}
        <g transform="translate(278, 22)">
          <rect
            x="0"
            y="0"
            width="164"
            height="86"
            rx="10"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="1.5"
          />
          <text
            x="82"
            y="22"
            textAnchor="middle"
            className="text-[11px] font-semibold fill-slate-300"
          >
            DC Power Supply
          </text>

          {/* Digital Voltage & Current Readout */}
          <rect x="18" y="32" width="128" height="30" rx="5" fill="#1E293B" stroke="#334155" />
          <text
            x="48"
            y="51"
            textAnchor="middle"
            className={`text-[13px] font-mono font-semibold ${
              isPowerOn ? 'fill-sky-300' : 'fill-slate-500'
            }`}
          >
            {isPowerOn ? `${voltage.toFixed(1)}V` : '0.0V'}
          </text>
          <line x1="82" y1="36" x2="82" y2="58" stroke="#334155" />
          <text
            x="114"
            y="51"
            textAnchor="middle"
            className={`text-[13px] font-mono font-semibold ${
              isFlowing ? 'fill-emerald-300' : 'fill-slate-500'
            }`}
          >
            {simulation.currentAmps.toFixed(2)}A
          </text>

          {/* Terminals */}
          <circle cx="8" cy="46" r="7" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.5" />
          <text x="8" y="50" textAnchor="middle" className="text-[12px] font-bold fill-white">
            −
          </text>
          <circle cx="156" cy="46" r="7" fill="#DC2626" stroke="#FEE2E2" strokeWidth="1.5" />
          <text x="156" y="50" textAnchor="middle" className="text-[12px] font-bold fill-white">
            +
          </text>

          <text
            x="82"
            y="76"
            textAnchor="middle"
            className="text-[10px] font-mono fill-slate-400"
          >
            {isFlowing ? 'CIRCUIT ACTIVE' : isPowerOn ? 'NO CONDUCTION' : 'STANDBY'}
          </text>
        </g>

        {/* ==================== BEAKER / CRUCIBLE VESSEL ==================== */}
        {/* Electrolyte fluid fill (when molten or aqueous) */}
        {!isSolid && (
          <g>
            <rect
              x="166"
              y="222"
              width="388"
              height="168"
              rx="10"
              fill={experiment.solutionColor}
              fillOpacity={experiment.solutionTintOpacity}
            />
            <ellipse
              cx="360"
              cy="222"
              rx="194"
              ry="7"
              fill={experiment.solutionColor}
              fillOpacity={Math.min(0.7, experiment.solutionTintOpacity + 0.18)}
            />
          </g>
        )}

        {/* Solid ionic lattice crystals at bottom when physicalState === 'solid' */}
        {isSolid && (
          <g>
            <rect
              x="170"
              y="264"
              width="380"
              height="124"
              rx="8"
              fill="#F1F5F9"
              stroke="#CBD5E1"
              strokeDasharray="4 4"
            />
            {/* Fixed alternating ionic lattice */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => {
                const cx = 200 + col * 40;
                const cy = 285 + row * 28;
                const isCation = (row + col) % 2 === 0;
                return (
                  <g key={`lat-${row}-${col}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="11"
                      fill={isCation ? '#E0F2FE' : '#FEE2E2'}
                      stroke={isCation ? '#0284C7' : '#DC2626'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={cx}
                      y={cy + 3.5}
                      textAnchor="middle"
                      className={`text-[8.5px] font-mono font-semibold ${
                        isCation ? 'fill-sky-900' : 'fill-red-900'
                      }`}
                    >
                      {isCation ? cationLabel : anionLabel}
                    </text>
                  </g>
                );
              })
            )}
            <rect
              x="228"
              y="230"
              width="264"
              height="24"
              rx="5"
              fill="#FEF3C7"
              stroke="#F59E0B"
            />
            <text
              x="360"
              y="246"
              textAnchor="middle"
              className="text-[11px] font-semibold fill-amber-900"
            >
              Fixed Ionic Lattice — Ions Cannot Move
            </text>
          </g>
        )}

        {/* ==================== GRAPHITE ELECTRODES ==================== */}
        {/* Left Electrode: Cathode (-) */}
        <g>
          <rect
            x="222"
            y="168"
            width="28"
            height="194"
            rx="4"
            fill="url(#graphiteGrad)"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
          {/* Solid metal plating coat on cathode if active and metal-coat */}
          {isFlowing && cathodeProduct?.appearance === 'metal-coat' && (
            <rect
              x="219"
              y="224"
              width="34"
              height="140"
              rx="5"
              fill={cathodeProduct.visualColor}
              fillOpacity="0.88"
              stroke="#78350F"
              strokeWidth="1"
            />
          )}
          {/* Molten metal pooling beneath cathode if molten-metal */}
          {isFlowing && cathodeProduct?.appearance === 'molten-metal' && (
            <ellipse
              cx="236"
              cy="382"
              rx="42"
              ry="10"
              fill={cathodeProduct.visualColor}
              stroke="#334155"
              strokeWidth="1.2"
            />
          )}
        </g>

        {/* Right Electrode: Anode (+) */}
        <g>
          <rect
            x="470"
            y="168"
            width="28"
            height="194"
            rx="4"
            fill="url(#graphiteGrad)"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
        </g>

        {/* Electrode Polarity Badges (High-contrast text + symbol, never hue-only) */}
        <g transform="translate(88, 178)">
          <rect x="0" y="0" width="116" height="44" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="58" y="18" textAnchor="middle" className="text-[12px] font-bold fill-[#0284C7]">
            Cathode (−)
          </text>
          <text x="58" y="34" textAnchor="middle" className="text-[10px] font-medium fill-slate-600">
            Reduction · Gain e⁻
          </text>
        </g>

        <g transform="translate(516, 178)">
          <rect x="0" y="0" width="116" height="44" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
          <text x="58" y="18" textAnchor="middle" className="text-[12px] font-bold fill-[#DC2626]">
            Anode (+)
          </text>
          <text x="58" y="34" textAnchor="middle" className="text-[10px] font-medium fill-slate-600">
            Oxidation · Lose e⁻
          </text>
        </g>

        {/* ==================== MOBILE IONS IN SOLUTION / MELT ==================== */}
        {!isSolid && (
          <g>
            {/* Cations migrating left toward Cathode (-) */}
            {[
              { x: 348, y: 268, label: cationLabel, delay: '0s', water: false },
              { x: 374, y: 316, label: cationLabel, delay: '1.1s', water: false },
              ...(physicalState === 'aqueous'
                ? [
                    { x: 356, y: 352, label: 'H⁺', delay: '0.55s', water: true },
                    { x: 332, y: 294, label: 'H⁺', delay: '1.75s', water: true },
                  ]
                : [{ x: 346, y: 354, label: cationLabel, delay: '2.0s', water: false }]),
            ].map((ion, idx) => (
              <g
                key={`cat-${idx}`}
                className={isFlowing ? 'animate-ion-left' : ''}
                style={
                  isFlowing
                    ? { animationDelay: ion.delay, animationDuration: `${Math.max(1.8, 3.6 - voltage * 0.14)}s` }
                    : undefined
                }
              >
                <circle
                  cx={ion.x}
                  cy={ion.y}
                  r="14"
                  fill={ion.water ? '#F0F9FF' : '#DBEAFE'}
                  stroke="#0284C7"
                  strokeWidth={ion.water ? '1.2' : '1.6'}
                  strokeDasharray={ion.water ? '3 2' : undefined}
                />
                <text
                  x={ion.x}
                  y={ion.y + 4}
                  textAnchor="middle"
                  className="text-[10px] font-mono font-semibold fill-sky-900"
                >
                  {ion.label}
                </text>
              </g>
            ))}

            {/* Anions migrating right toward Anode (+) */}
            {[
              { x: 382, y: 260, label: anionLabel, delay: '0.2s', water: false },
              { x: 366, y: 336, label: anionLabel, delay: '1.4s', water: false },
              ...(physicalState === 'aqueous'
                ? [
                    { x: 392, y: 298, label: 'OH⁻', delay: '0.8s', water: true },
                    { x: 376, y: 364, label: 'OH⁻', delay: '2.1s', water: true },
                  ]
                : [{ x: 390, y: 302, label: anionLabel, delay: '2.2s', water: false }]),
            ].map((ion, idx) => (
              <g
                key={`an-${idx}`}
                className={isFlowing ? 'animate-ion-right' : ''}
                style={
                  isFlowing
                    ? { animationDelay: ion.delay, animationDuration: `${Math.max(1.8, 3.6 - voltage * 0.14)}s` }
                    : undefined
                }
              >
                <circle
                  cx={ion.x}
                  cy={ion.y}
                  r="14"
                  fill={ion.water ? '#FFF1F2' : '#FEE2E2'}
                  stroke="#DC2626"
                  strokeWidth={ion.water ? '1.2' : '1.6'}
                  strokeDasharray={ion.water ? '3 2' : undefined}
                />
                <text
                  x={ion.x}
                  y={ion.y + 4}
                  textAnchor="middle"
                  className="text-[10px] font-mono font-semibold fill-red-900"
                >
                  {ion.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* ==================== GAS BUBBLES AT ELECTRODES ==================== */}
        {isFlowing && cathodeProduct?.appearance === 'gas' && (
          <g>
            {[
              { cx: 215, cy: 330, r: 4.5, d: '0s' },
              { cx: 256, cy: 345, r: 5.5, d: '0.4s' },
              { cx: 218, cy: 295, r: 4, d: '0.9s' },
              { cx: 254, cy: 310, r: 5, d: '1.3s' },
              { cx: 213, cy: 265, r: 4.5, d: '1.7s' },
            ].map((b, i) => (
              <circle
                key={`cb-${i}`}
                cx={b.cx}
                cy={b.cy}
                r={b.r}
                fill={cathodeProduct.visualColor}
                fillOpacity="0.55"
                stroke={cathodeProduct.visualColor}
                strokeWidth="1.2"
                className="animate-bubble"
                style={{ animationDelay: b.d }}
              />
            ))}
          </g>
        )}

        {isFlowing && anodeProduct?.appearance === 'gas' && (
          <g>
            {[
              { cx: 463, cy: 332, r: 4.5, d: '0.1s' },
              { cx: 504, cy: 344, r: 5.5, d: '0.55s' },
              { cx: 466, cy: 296, r: 4.5, d: '1.0s' },
              { cx: 502, cy: 308, r: 5, d: '1.45s' },
              { cx: 462, cy: 264, r: 4, d: '1.85s' },
            ].map((b, i) => (
              <circle
                key={`ab-${i}`}
                cx={b.cx}
                cy={b.cy}
                r={b.r}
                fill={anodeProduct.visualColor}
                fillOpacity="0.65"
                stroke={anodeProduct.visualColor}
                strokeWidth="1.2"
                className="animate-bubble"
                style={{ animationDelay: b.d }}
              />
            ))}
          </g>
        )}

        {/* ==================== BEAKER GLASS OUTLINE ==================== */}
        <path
          d="M 160 198 L 166 382 Q 166 392 178 392 L 542 392 Q 554 392 554 382 L 560 198"
          fill="url(#glassBeaker)"
          stroke="#475569"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* ==================== BUNSEN BURNER HEAT FOR MOLTEN SALTS ==================== */}
        {isMolten && (
          <g transform="translate(320, 396)">
            {/* Gauze & tripod line */}
            <line x1="-130" y1="0" x2="210" y2="0" stroke="#64748B" strokeWidth="3" strokeDasharray="8 4" />
            {/* Flame */}
            <path
              d="M 40 42 C 22 30 26 10 40 2 C 54 10 58 30 40 42 Z"
              fill="url(#flameOuter)"
              className="animate-flame"
            />
            <rect x="33" y="42" width="14" height="18" rx="2" fill="#475569" />
            <text x="115" y="28" className="text-[11px] font-mono font-semibold fill-amber-700">
              HEAT ({experiment.meltingPointC ?? 500} °C)
            </text>
          </g>
        )}

        {/* ==================== ACTIVE PRODUCT CALLOUT TAGS ==================== */}
        {isFlowing && cathodeProduct && (
          <g transform="translate(24, 244)">
            <rect x="0" y="0" width="124" height="58" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.2" />
            <text x="10" y="18" className="text-[10px] font-semibold fill-sky-700">
              Cathode Product
            </text>
            <text x="10" y="36" className="text-[13px] font-bold fill-slate-900">
              {cathodeProduct.productName}
            </text>
            <text x="10" y="50" className="text-[10px] font-mono fill-slate-600">
              {cathodeProduct.appearance === 'gas' ? 'Gas bubbles' : 'Metal deposit'}
            </text>
          </g>
        )}

        {isFlowing && anodeProduct && (
          <g transform="translate(572, 244)">
            <rect x="0" y="0" width="124" height="58" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
            <text x="10" y="18" className="text-[10px] font-semibold fill-red-700">
              Anode Product
            </text>
            <text x="10" y="36" className="text-[13px] font-bold fill-slate-900">
              {anodeProduct.productName}
            </text>
            <text x="10" y="50" className="text-[10px] font-mono fill-slate-600">
              Gas evolving
            </text>
          </g>
        )}

        {/* ==================== LIVE GAS TEST VISUAL OVERLAY ==================== */}
        {isFlowing && activeGasTest === 'cathode' && cathodeProduct?.gasTest && (
          <g transform="translate(154, 114)">
            <rect x="0" y="0" width="166" height="42" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="83" y="17" textAnchor="middle" className="text-[10.5px] font-bold fill-amber-900">
              Test: {cathodeProduct.gasTest.testName}
            </text>
            <text x="83" y="32" textAnchor="middle" className="text-[10px] font-semibold fill-amber-800">
              Result: Squeaky pop! (H₂)
            </text>
          </g>
        )}

        {isFlowing && activeGasTest === 'anode' && anodeProduct?.gasTest && (
          <g transform="translate(400, 114)">
            <rect x="0" y="0" width="178" height="42" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="89" y="17" textAnchor="middle" className="text-[10.5px] font-bold fill-emerald-900">
              Test: {anodeProduct.gasTest.testName}
            </text>
            <text x="89" y="32" textAnchor="middle" className="text-[10px] font-semibold fill-emerald-800">
              {anodeProduct.productName === 'Chlorine'
                ? 'Bleaches litmus white! (Cl₂)'
                : 'Relights glowing splint! (O₂)'}
            </text>
          </g>
        )}

        {/* Footer legend inside canvas */}
        <g transform="translate(24, 434)">
          <text x="0" y="0" className="text-[11px] font-medium fill-slate-500">
            {physicalState === 'aqueous'
              ? 'Dashed ions (H⁺, OH⁻) come from partial ionisation of water molecules.'
              : physicalState === 'molten'
                ? 'Molten salt: only the compound’s own cations and anions are present.'
                : 'Solid lattice: ions cannot move until melted or dissolved in water.'}
          </text>
        </g>
      </svg>
    </div>
  );
}
