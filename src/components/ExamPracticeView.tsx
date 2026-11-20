import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  HALF_EQUATION_CHALLENGES,
  PRODUCT_CHALLENGES,
  gradeHalfEquation,
  gradeProductPrediction,
} from '../chemistry/practice';
import { ChemFormula } from './ChemFormula';

type PracticeTab = 'predict' | 'equations';

export function ExamPracticeView() {
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('predict');

  // Product Prediction state
  const [predIndex, setPredIndex] = useState(0);
  const [selectedCathode, setSelectedCathode] = useState('');
  const [selectedAnode, setSelectedAnode] = useState('');
  const [selectedRemaining, setSelectedRemaining] = useState('');
  const [predSubmitted, setPredSubmitted] = useState(false);
  const [predMasteredIds, setPredMasteredIds] = useState<string[]>([]);

  // Half-Equation Gap Fill state
  const [eqIndex, setEqIndex] = useState(0);
  const [gapAnswers, setGapAnswers] = useState<Record<string, string>>({});
  const [activeGapId, setActiveGapId] = useState<string>('g1');
  const [eqSubmitted, setEqSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [eqMasteredIds, setEqMasteredIds] = useState<string[]>([]);

  const currentPred = PRODUCT_CHALLENGES[predIndex];
  const predGrade = gradeProductPrediction(currentPred, {
    cathode: selectedCathode,
    anode: selectedAnode,
    remaining: selectedRemaining || undefined,
  });

  const currentEq = HALF_EQUATION_CHALLENGES[eqIndex];
  const eqGapIds = currentEq.segments
    .filter((s) => s.type === 'gap' && s.gapId)
    .map((s) => s.gapId!);
  const eqGrade = gradeHalfEquation(currentEq, gapAnswers);

  const selectPredQuestion = (idx: number) => {
    setPredIndex(idx);
    setSelectedCathode('');
    setSelectedAnode('');
    setSelectedRemaining('');
    setPredSubmitted(false);
  };

  const handleCheckPrediction = () => {
    setPredSubmitted(true);
    if (predGrade.allCorrect && !predMasteredIds.includes(currentPred.id)) {
      setPredMasteredIds((prev) => [...prev, currentPred.id]);
    }
  };

  const selectEqQuestion = (idx: number) => {
    const nextEq = HALF_EQUATION_CHALLENGES[idx];
    const firstGap =
      nextEq.segments.find((s) => s.type === 'gap' && s.gapId)?.gapId ?? 'g1';
    setEqIndex(idx);
    setGapAnswers({});
    setActiveGapId(firstGap);
    setEqSubmitted(false);
    setShowHint(false);
  };

  const handleTokenPick = (token: string) => {
    if (!activeGapId) return;
    const nextAnswers = { ...gapAnswers, [activeGapId]: token };
    setGapAnswers(nextAnswers);
    setEqSubmitted(false);

    // Advance focus automatically to the next unfilled gap
    const nextEmpty = eqGapIds.find((id) => id !== activeGapId && !nextAnswers[id]);
    if (nextEmpty) {
      setActiveGapId(nextEmpty);
    }
  };

  const handleCheckEquation = () => {
    setEqSubmitted(true);
    if (eqGrade.allCorrect && !eqMasteredIds.includes(currentEq.id)) {
      setEqMasteredIds((prev) => [...prev, currentEq.id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            AQA GCSE Exam Skills · Product Predictions &amp; Higher Tier Half Equations
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Electrolysis Exam Practice
          </h1>
        </div>

        <div
          className="inline-flex max-w-full items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          role="group"
          aria-label="Practice mode"
        >
          <button
            type="button"
            onClick={() => setPracticeTab('predict')}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              practiceTab === 'predict'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Predict Products ({predMasteredIds.length}/{PRODUCT_CHALLENGES.length})
          </button>
          <button
            type="button"
            onClick={() => setPracticeTab('equations')}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              practiceTab === 'equations'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Half-Equation Gaps ({eqMasteredIds.length}/{HALF_EQUATION_CHALLENGES.length})
          </button>
        </div>
      </div>

      {practiceTab === 'predict' ? (
        /* ==================== PRODUCT PREDICTION WORKSPACE ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question List Sidebar */}
          <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">Reaction Scenarios</h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {predMasteredIds.length} / {PRODUCT_CHALLENGES.length} mastered
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {PRODUCT_CHALLENGES.map((item, idx) => {
                const isActive = idx === predIndex;
                const isDone = predMasteredIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectPredQuestion(idx)}
                    className={`w-full text-left px-5 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#0F4C81]/[0.06]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-sm truncate ${
                          isActive ? 'font-bold text-[#0F4C81]' : 'font-medium text-slate-800'
                        }`}
                      >
                        {idx + 1}. {item.promptTitle}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <ChemFormula text={item.formula} />
                        <span aria-hidden="true">·</span>
                        <span>{item.mode === 'molten' ? 'Molten' : 'Aqueous'}</span>
                      </div>
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-label="Completed"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Prediction Challenge Card */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Question {predIndex + 1} of {PRODUCT_CHALLENGES.length} ·{' '}
                  {currentPred.mode === 'molten' ? 'Molten Ionic Compound' : 'Aqueous Solution'}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {currentPred.promptTitle}{' '}
                  <span className="text-slate-500 font-normal">
                    (<ChemFormula text={currentPred.formula} />)
                  </span>
                </h2>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500">Ions present in vessel</div>
                <div className="text-sm font-mono font-semibold text-slate-900 mt-0.5">
                  {currentPred.ionsHint.map((ion, i) => (
                    <span key={ion}>
                      <ChemFormula text={ion} />
                      {i < currentPred.ionsHint.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Cathode & Anode Selection Grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cathode Choice */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0284C7]">
                    1. Product at Cathode (−)
                  </span>
                  <span className="text-xs text-slate-500">Reduction</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {currentPred.cathodeOptions.map((opt) => {
                    const isSelected = selectedCathode === opt;
                    const showRight = predSubmitted && opt === currentPred.correctCathode;
                    const showWrong =
                      predSubmitted && isSelected && opt !== currentPred.correctCathode;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSelectedCathode(opt);
                          setPredSubmitted(false);
                        }}
                        className={`px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                            : showWrong
                              ? 'bg-red-50 border-red-400 text-red-900'
                              : isSelected
                                ? 'bg-[#0F4C81]/10 border-[#0F4C81] text-[#0F4C81] font-semibold'
                                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt}</span>
                        {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        {showWrong && <XCircle className="w-4 h-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Anode Choice */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#DC2626]">
                    2. Product at Anode (+)
                  </span>
                  <span className="text-xs text-slate-500">Oxidation</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {currentPred.anodeOptions.map((opt) => {
                    const isSelected = selectedAnode === opt;
                    const showRight = predSubmitted && opt === currentPred.correctAnode;
                    const showWrong =
                      predSubmitted && isSelected && opt !== currentPred.correctAnode;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSelectedAnode(opt);
                          setPredSubmitted(false);
                        }}
                        className={`px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                            : showWrong
                              ? 'bg-red-50 border-red-400 text-red-900'
                              : isSelected
                                ? 'bg-[#0F4C81]/10 border-[#0F4C81] text-[#0F4C81] font-semibold'
                                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt}</span>
                        {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        {showWrong && <XCircle className="w-4 h-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Optional 3rd Question for Aqueous Solutions: Remaining Substance */}
            {currentPred.remainingOptions && (
              <div className="space-y-2.5 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    3. What remains in solution after electrolysis?
                  </span>
                  <span className="text-xs text-slate-500">AQA Aqueous Check</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentPred.remainingOptions.map((opt) => {
                    const isSelected = selectedRemaining === opt;
                    const showRight = predSubmitted && opt === currentPred.correctRemaining;
                    const showWrong =
                      predSubmitted && isSelected && opt !== currentPred.correctRemaining;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSelectedRemaining(opt);
                          setPredSubmitted(false);
                        }}
                        className={`px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                            : showWrong
                              ? 'bg-red-50 border-red-400 text-red-900'
                              : isSelected
                                ? 'bg-[#0F4C81]/10 border-[#0F4C81] text-[#0F4C81] font-semibold'
                                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt}</span>
                        {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        {showWrong && <XCircle className="w-4 h-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleCheckPrediction}
                disabled={!predGrade.isComplete}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  predGrade.isComplete
                    ? 'bg-[#0F4C81] hover:bg-[#0B3B66] text-white cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                Check Prediction
              </button>

              {predIndex < PRODUCT_CHALLENGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => selectPredQuestion(predIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Next Reaction
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant AQA Mark-Scheme Feedback */}
            {predSubmitted && (
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  predGrade.allCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {predGrade.allCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      Spot on — all predicted products match AQA discharge rules.
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-600" />
                      Not quite — review the AQA mark-scheme reasoning below:
                    </>
                  )}
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                  <li>
                    <strong>Cathode ({currentPred.correctCathode}):</strong>{' '}
                    {currentPred.cathodeReasoning}
                  </li>
                  <li>
                    <strong>Anode ({currentPred.correctAnode}):</strong>{' '}
                    {currentPred.anodeReasoning}
                  </li>
                  {currentPred.remainingReasoning && (
                    <li>
                      <strong>Remaining ({currentPred.correctRemaining}):</strong>{' '}
                      {currentPred.remainingReasoning}
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ==================== HALF-EQUATION GAP FILL WORKSPACE ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Equations List Sidebar */}
          <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">AQA Higher Tier Equations</h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {eqMasteredIds.length} / {HALF_EQUATION_CHALLENGES.length} mastered
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {HALF_EQUATION_CHALLENGES.map((eq, idx) => {
                const isActive = idx === eqIndex;
                const isDone = eqMasteredIds.includes(eq.id);
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => selectEqQuestion(idx)}
                    className={`w-full text-left px-5 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#0F4C81]/[0.06]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-sm truncate ${
                          isActive ? 'font-bold text-[#0F4C81]' : 'font-medium text-slate-800'
                        }`}
                      >
                        {idx + 1}. {eq.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {eq.electrode} · {eq.process}
                      </div>
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-label="Completed"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Interactive Gap Fill Builder */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Equation {eqIndex + 1} of {HALF_EQUATION_CHALLENGES.length} ·{' '}
                  <span
                    className={
                      currentEq.process === 'Reduction'
                        ? 'text-[#0284C7] font-semibold'
                        : 'text-[#DC2626] font-semibold'
                    }
                  >
                    {currentEq.electrode} ({currentEq.process})
                  </span>
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">{currentEq.title}</h2>
                <p className="text-xs text-slate-600 mt-1">{currentEq.context}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setGapAnswers({});
                  setActiveGapId(eqGapIds[0] ?? 'g1');
                  setEqSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Gaps
              </button>
            </div>

            {/* Equation Display with Clickable Gap Slots */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 px-5 py-8 flex flex-wrap items-center justify-center gap-2 text-2xl font-mono">
              {currentEq.segments.map((seg, idx) => {
                if (seg.type === 'text') {
                  return (
                    <span key={`txt-${idx}`} className="text-slate-900 font-semibold">
                      <ChemFormula text={seg.value ?? ''} />
                    </span>
                  );
                }

                const gapId = seg.gapId!;
                const filledValue = gapAnswers[gapId];
                const isActive = activeGapId === gapId;
                const isRight = eqSubmitted && eqGrade.perGap[gapId];
                const isWrong = eqSubmitted && !eqGrade.perGap[gapId];

                return (
                  <button
                    key={gapId}
                    type="button"
                    onClick={() => setActiveGapId(gapId)}
                    aria-label={`Gap ${gapId}${filledValue ? `, currently ${filledValue}` : ', empty'}`}
                    className={`min-w-[84px] h-12 px-3 rounded-lg border-2 font-mono text-lg font-bold transition-all cursor-pointer flex items-center justify-center ${
                      isRight
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : isWrong
                          ? 'bg-red-50 border-red-400 text-red-900'
                          : isActive
                            ? 'bg-white border-[#0F4C81] text-[#0F4C81] shadow-sm'
                            : 'bg-white border-dashed border-slate-400 text-slate-700 hover:border-slate-600'
                    }`}
                  >
                    {filledValue ? (
                      <ChemFormula text={filledValue} />
                    ) : (
                      <span className="text-xs font-sans font-medium text-slate-400">
                        Select...
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Chemical Token Bank */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Click a chemical species below to fill the highlighted gap:
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C81] hover:underline cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Hide Hint' : 'Show Balancing Hint'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {currentEq.tokenBank.map((token) => (
                  <button
                    key={token}
                    type="button"
                    aria-label={`Insert ${token}`}
                    onClick={() => handleTokenPick(token)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#0F4C81] hover:bg-[#0F4C81]/5 text-base font-semibold text-slate-900 transition-colors cursor-pointer"
                  >
                    <ChemFormula text={token} />
                  </button>
                ))}
              </div>

              {showHint && (
                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <strong>Hint:</strong> {currentEq.hint}
                </p>
              )}
            </div>

            {/* Check & Next Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleCheckEquation}
                disabled={!eqGrade.isComplete}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  eqGrade.isComplete
                    ? 'bg-[#0F4C81] hover:bg-[#0B3B66] text-white cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                Check Half Equation
              </button>

              {eqIndex < HALF_EQUATION_CHALLENGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => selectEqQuestion(eqIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Next Equation
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Feedback Banner */}
            {eqSubmitted && (
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  eqGrade.allCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-red-50/70 border-red-200 text-red-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {eqGrade.allCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      Balanced correctly — atoms and charges match on both sides.
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-600" />
                      Check the red-bordered gap(s) — atoms and total charge must balance.
                    </>
                  )}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Full Half Equation:</strong>{' '}
                  <ChemFormula text={currentEq.fullEquation} className="font-semibold text-slate-900" />{' '}
                  — {currentEq.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
