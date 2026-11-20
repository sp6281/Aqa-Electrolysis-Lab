import { X } from 'lucide-react';
import { REACTIVITY_SERIES } from '../chemistry/electrolytes';
import { ChemFormula } from './ChemFormula';

interface RulesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RulesDrawer({ isOpen, onClose }: RulesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aqa-rules-title"
    >
      <div className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-xl border-l border-slate-200 flex flex-col">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">AQA Specification 4.4.3</p>
            <h2 id="aqa-rules-title" className="text-lg font-bold text-slate-900">
              Electrolysis Quick Reference
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AQA Rules Guide"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-sm text-slate-700">
          {/* Mnemonics */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">1. Key Mnemonics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono font-bold text-slate-900">PANIC</div>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>P</strong>ositive is <strong>A</strong>node, <strong>N</strong>egative{' '}
                  <strong>I</strong>s <strong>C</strong>athode.
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-mono font-bold text-slate-900">OIL RIG</div>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>O</strong>xidation <strong>I</strong>s <strong>L</strong>oss of electrons
                  (Anode). <strong>R</strong>eduction <strong>I</strong>s <strong>G</strong>ain
                  (Cathode).
                </p>
              </div>
            </div>
          </section>

          {/* Aqueous Discharge Rules */}
          <section className="space-y-3 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-bold text-slate-900">
              2. Aqueous Solution Discharge Rules
            </h3>
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-lg border border-sky-200 bg-sky-50/50">
                <div className="text-xs font-bold text-[#0284C7]">At the Cathode (−)</div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  <strong>Hydrogen gas</strong> (<ChemFormula text="H2" />) is produced if the metal
                  is <strong>more reactive</strong> than hydrogen. Otherwise, the{' '}
                  <strong>metal</strong> (Cu, Ag, Au) is produced.
                </p>
              </div>
              <div className="p-3.5 rounded-lg border border-red-200 bg-red-50/50">
                <div className="text-xs font-bold text-[#DC2626]">At the Anode (+)</div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  A <strong>halogen</strong> (<ChemFormula text="Cl2" />, <ChemFormula text="Br2" />,{' '}
                  <ChemFormula text="I2" />) is produced if a halide ion is present. Otherwise,{' '}
                  <strong>oxygen gas</strong> (<ChemFormula text="O2" />) is produced from{' '}
                  <ChemFormula text="OH^-" /> ions: <ChemFormula text="4OH^- -> O2 + 2H2O + 4e^-" />.
                </p>
              </div>
            </div>
          </section>

          {/* Reactivity Series */}
          <section className="space-y-2.5 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-bold text-slate-900">
              3. Reactivity Series (Most → Least Reactive)
            </h3>
            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 overflow-hidden">
              {REACTIVITY_SERIES.map((el) => (
                <div
                  key={el.name}
                  className={`px-3.5 py-2 flex items-center justify-between text-xs ${
                    el.position === 'hydrogen'
                      ? 'bg-sky-50 font-bold text-[#0284C7]'
                      : el.position === 'reference'
                        ? 'bg-amber-50/70 font-semibold text-amber-900'
                        : 'bg-white text-slate-700'
                  }`}
                >
                  <span>
                    {el.name} ({el.symbol})
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {el.position === 'above-h'
                      ? 'H₂ forms in aq'
                      : el.position === 'below-h'
                        ? 'Metal forms in aq'
                        : el.position === 'hydrogen'
                          ? 'Aqueous cathode cutoff'
                          : 'Extraction cutoff'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Gas Tests */}
          <section className="space-y-2 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-bold text-slate-900">4. Required Practical Gas Tests</h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li>
                <strong>Hydrogen (H₂):</strong> Burns with a squeaky pop using a lit splint.
              </li>
              <li>
                <strong>Oxygen (O₂):</strong> Relights a glowing wooden splint.
              </li>
              <li>
                <strong>Chlorine (Cl₂):</strong> Bleaches damp blue litmus paper white.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
