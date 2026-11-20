import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { CELL_ANATOMY_PARTS } from '../chemistry/electrolytes';
import { gradeCellLabels } from '../chemistry/practice';

type AnatomyMode = 'explore' | 'quiz';

export function CellAnatomyView() {
  const [mode, setMode] = useState<AnatomyMode>('explore');
  const [selectedPartId, setSelectedPartId] = useState<string>(CELL_ANATOMY_PARTS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizChecked, setQuizChecked] = useState<boolean>(false);

  const selectedPart =
    CELL_ANATOMY_PARTS.find((p) => p.id === selectedPartId) ?? CELL_ANATOMY_PARTS[0];

  const quizGrade = gradeCellLabels(CELL_ANATOMY_PARTS, quizAnswers);

  const handleAssignLabel = (partId: string, chosenId: string) => {
    setQuizAnswers((prev) => ({ ...prev, [partId]: chosenId }));
    setQuizChecked(false);
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizChecked(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            AQA GCSE Chemistry 4.4.3.1 · Apparatus &amp; Definitions
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Electrolysis Cell Anatomy
          </h1>
        </div>

        <div
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          role="group"
          aria-label="Cell anatomy mode"
        >
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'explore'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Explore Parts
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Name the Parts Quiz
          </button>
        </div>
      </div>

      {/* Main Two-Zone Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Interactive Annotated Cell Diagram */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">
              {mode === 'explore'
                ? 'Click any numbered pin to inspect its role in the cell'
                : 'Match each numbered pin (1–8) to the correct AQA component name'}
            </span>
            <span className="text-xs font-mono text-slate-500">8 Examinable Parts</span>
          </div>

          <div className="p-3 sm:p-4 bg-[#F8FAFC]">
            <svg
              viewBox="0 0 700 440"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Labelled GCSE electrolysis cell diagram with 8 numbered pins"
            >
              {/* Subtle lab grid */}
              <rect x="0" y="0" width="700" height="440" fill="#F8FAFC" />
              <g stroke="#E2E8F0" strokeWidth="0.6" opacity="0.65">
                {[100, 200, 300, 400, 500, 600].map((x) => (
                  <line key={`ax-${x}`} x1={x} y1="0" x2={x} y2="440" />
                ))}
                {[80, 160, 240, 320, 400].map((y) => (
                  <line key={`ay-${y}`} x1="0" y1={y} x2="700" y2={y} />
                ))}
              </g>

              {/* External Wires */}
              <path
                d="M 294 96 L 238 96 L 238 190"
                fill="none"
                stroke="#0284C7"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 462 190 L 462 96 L 406 96"
                fill="none"
                stroke="#DC2626"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Electron direction arrows along wires */}
              <polygon points="462,130 456,142 468,142" fill="#DC2626" />
              <polygon points="238,142 232,130 244,130" fill="#0284C7" />
              <text x="478" y="138" className="text-[11px] font-mono font-semibold fill-slate-700">
                e⁻
              </text>
              <text x="216" y="138" className="text-[11px] font-mono font-semibold fill-slate-700">
                e⁻
              </text>

              {/* DC Power Supply Box */}
              <g transform="translate(292, 68)">
                <rect x="0" y="0" width="116" height="54" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
                <text x="58" y="24" textAnchor="middle" className="text-[11px] font-bold fill-white">
                  DC Supply
                </text>
                <text x="20" y="42" textAnchor="middle" className="text-[13px] font-bold fill-sky-400">
                  −
                </text>
                <text x="58" y="42" textAnchor="middle" className="text-[10px] font-mono fill-slate-400">
                  6V DC
                </text>
                <text x="96" y="42" textAnchor="middle" className="text-[13px] font-bold fill-red-400">
                  +
                </text>
              </g>

              {/* Electrolyte Liquid */}
              <rect x="176" y="246" width="348" height="156" rx="8" fill="#BAE6FD" fillOpacity="0.45" />
              <ellipse cx="350" cy="246" rx="174" ry="6" fill="#7DD3FC" fillOpacity="0.6" />

              {/* Left Graphite Electrode (Cathode -) */}
              <rect x="224" y="190" width="28" height="184" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.2" />
              <text x="238" y="212" textAnchor="middle" className="text-[13px] font-bold fill-sky-300">
                −
              </text>

              {/* Right Graphite Electrode (Anode +) */}
              <rect x="448" y="190" width="28" height="184" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.2" />
              <text x="462" y="212" textAnchor="middle" className="text-[13px] font-bold fill-red-300">
                +
              </text>

              {/* Ions inside Electrolyte */}
              {/* Cation moving left */}
              <g>
                <circle cx="298" cy="312" r="15" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.6" />
                <text x="298" y="317" textAnchor="middle" className="text-[12px] font-mono font-bold fill-sky-900">
                  +
                </text>
                <path d="M 280 312 L 260 312" stroke="#0284C7" strokeWidth="2" markerEnd="none" />
                <polygon points="256,312 264,307 264,317" fill="#0284C7" />
              </g>

              {/* Anion moving right */}
              <g>
                <circle cx="404" cy="356" r="15" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
                <text x="404" y="361" textAnchor="middle" className="text-[12px] font-mono font-bold fill-red-900">
                  −
                </text>
                <path d="M 422 356 L 440 356" stroke="#DC2626" strokeWidth="2" />
                <polygon points="444,356 436,351 436,361" fill="#DC2626" />
              </g>

              {/* Beaker Glass Wall */}
              <path
                d="M 170 220 L 176 394 Q 176 404 188 404 L 512 404 Q 524 404 524 394 L 530 220"
                fill="none"
                stroke="#475569"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Leader Lines & Interactive Pins for all 8 Parts */}
              {CELL_ANATOMY_PARTS.map((part) => {
                const isSelected = selectedPartId === part.id;
                const isQuizRight = quizChecked && quizGrade.perPin[part.id];
                const isQuizWrong = quizChecked && !quizGrade.perPin[part.id];

                let pinFill = '#0F4C81';
                if (mode === 'quiz' && quizChecked) {
                  pinFill = isQuizRight ? '#059669' : '#DC2626';
                } else if (isSelected) {
                  pinFill = '#0F172A';
                }

                // In explore mode, show label next to outer pins; in quiz mode show number only
                const showCalloutLabel = mode === 'explore';
                const labelOnLeft = part.pinX < 200;
                const labelOnRight = part.pinX > 500;

                return (
                  <g
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    className="cursor-pointer"
                  >
                    {/* Leader line from pin to target */}
                    <line
                      x1={part.pinX}
                      y1={part.pinY}
                      x2={part.targetX}
                      y2={part.targetY}
                      stroke={isSelected ? '#0F172A' : '#64748B'}
                      strokeWidth={isSelected ? '2' : '1.4'}
                      strokeDasharray={isSelected ? undefined : '3 3'}
                    />
                    <circle cx={part.targetX} cy={part.targetY} r="3.5" fill={pinFill} />

                    {/* Highlight halo when selected */}
                    {isSelected && (
                      <circle
                        cx={part.pinX}
                        cy={part.pinY}
                        r="19"
                        fill={pinFill}
                        fillOpacity="0.16"
                      />
                    )}

                    {/* Numbered Pin */}
                    <circle
                      cx={part.pinX}
                      cy={part.pinY}
                      r="14"
                      fill={pinFill}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={part.pinX}
                      y={part.pinY + 4}
                      textAnchor="middle"
                      className="text-[11px] font-mono font-bold fill-white"
                    >
                      {part.pinNumber}
                    </text>

                    {/* Clean text callout in Explore Mode */}
                    {showCalloutLabel && (
                      <text
                        x={
                          labelOnLeft
                            ? part.pinX - 20
                            : labelOnRight
                              ? part.pinX + 20
                              : part.pinX
                        }
                        y={
                          !labelOnLeft && !labelOnRight
                            ? part.pinY - 20
                            : part.pinY + 4
                        }
                        textAnchor={
                          labelOnLeft ? 'end' : labelOnRight ? 'start' : 'middle'
                        }
                        className={`text-[11px] font-semibold ${
                          isSelected ? 'fill-slate-900' : 'fill-slate-600'
                        }`}
                      >
                        {part.shortLabel}
                      </text>
                    )}

                    {/* Quiz mode status tag */}
                    {mode === 'quiz' && (isQuizRight || isQuizWrong) && (
                      <text
                        x={part.pinX}
                        y={part.pinY - 19}
                        textAnchor="middle"
                        className={`text-[10px] font-bold ${
                          isQuizRight ? 'fill-emerald-700' : 'fill-red-700'
                        }`}
                      >
                        {isQuizRight ? 'Correct' : 'Check'}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* RIGHT: Explorer Detail Card OR Name-the-Parts Quiz Form */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-5">
          {mode === 'explore' ? (
            <>
              {/* Active Part Explanation */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-[#0F4C81]">
                    Pin {selectedPart.pinNumber} of {CELL_ANATOMY_PARTS.length}
                  </span>
                  <span className="text-xs text-slate-500">{selectedPart.chargeOrRole}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{selectedPart.name}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedPart.definition}</p>
                <div className="pt-3 border-t border-slate-200">
                  <div className="text-xs font-bold text-slate-900">AQA Exam Point</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {selectedPart.examNote}
                  </p>
                </div>
              </div>

              {/* Part Directory */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-5 py-3 border-b border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900">All Cell Components</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {CELL_ANATOMY_PARTS.map((part) => {
                    const active = part.id === selectedPart.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => setSelectedPartId(part.id)}
                        className={`w-full text-left px-5 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active ? 'bg-[#0F4C81]/[0.06]' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                              active
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {part.pinNumber}
                          </span>
                          <span
                            className={`text-sm font-medium truncate ${
                              active ? 'text-[#0F4C81] font-semibold' : 'text-slate-800'
                            }`}
                          >
                            {part.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* QUIZ MODE: Name the 8 Parts */
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Name the Cell Parts</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Assigned {quizGrade.answeredCount} / {quizGrade.total} pins
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>

              <div className="p-5 space-y-3.5">
                {CELL_ANATOMY_PARTS.map((part) => {
                  const chosen = quizAnswers[part.id] ?? '';
                  const isCorrect = quizChecked && quizGrade.perPin[part.id];
                  const isWrong = quizChecked && !quizGrade.perPin[part.id];

                  return (
                    <div
                      key={part.id}
                      onFocus={() => setSelectedPartId(part.id)}
                      className="space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor={`pin-select-${part.pinNumber}`}
                          className="text-xs font-semibold text-slate-800"
                        >
                          Pin {part.pinNumber}
                        </label>
                        {isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Correct
                          </span>
                        )}
                        {isWrong && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                            <XCircle className="w-3.5 h-3.5" />
                            Answer: {part.shortLabel}
                          </span>
                        )}
                      </div>
                      <select
                        id={`pin-select-${part.pinNumber}`}
                        value={chosen}
                        onChange={(e) => handleAssignLabel(part.id, e.target.value)}
                        className={`w-full rounded-lg border px-3 py-2 text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] ${
                          isCorrect
                            ? 'border-emerald-500 bg-emerald-50/40'
                            : isWrong
                              ? 'border-red-400 bg-red-50/40'
                              : 'border-slate-300'
                        }`}
                      >
                        <option value="">Select component name...</option>
                        {CELL_ANATOMY_PARTS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}

                <div className="pt-3 border-t border-slate-200 space-y-3">
                  <button
                    type="button"
                    onClick={() => setQuizChecked(true)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#0F4C81] hover:bg-[#0B3B66] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Check Labels
                  </button>

                  {quizChecked && (
                    <div
                      className={`p-3.5 rounded-lg border text-sm ${
                        quizGrade.allCorrect
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="font-bold tabular-nums">
                        Score: {quizGrade.correctCount} / {quizGrade.total} correct
                      </div>
                      <p className="text-xs mt-1">
                        {quizGrade.allCorrect
                          ? 'Every component of the GCSE electrolysis cell is accurately named.'
                          : 'Review the corrected pins above or switch to Explore Parts to revise their definitions.'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
