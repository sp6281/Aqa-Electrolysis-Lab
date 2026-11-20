import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { LiveLabView } from './components/LiveLabView';
import { CellAnatomyView } from './components/CellAnatomyView';
import { AluminiumPlantView } from './components/AluminiumPlantView';
import { ExamPracticeView } from './components/ExamPracticeView';
import { RulesDrawer } from './components/RulesDrawer';

type AppTab = 'lab' | 'anatomy' | 'aluminium' | 'practice';

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'lab', label: 'Live Lab' },
  { id: 'anatomy', label: 'Cell Anatomy' },
  { id: 'aluminium', label: 'Aluminium Plant' },
  { id: 'practice', label: 'Exam Practice' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('lab');
  const [rulesOpen, setRulesOpen] = useState(false);

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabChange('lab')}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ElectroLab AQA
          </button>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabChange(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#0F4C81] text-[#0F4C81]'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              AQA Rules Guide
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row (only below md) */}
        <nav
          aria-label="Mobile sections"
          className="md:hidden border-t border-slate-200 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto bg-white"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F4C81]/10 text-[#0F4C81]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'lab' && <LiveLabView />}
        {activeTab === 'anatomy' && <CellAnatomyView />}
        {activeTab === 'aluminium' && <AluminiumPlantView />}
        {activeTab === 'practice' && <ExamPracticeView />}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>ElectroLab AQA · Aligned to AQA GCSE Chemistry 8462 (Topic 4.4.3 Electrolysis)</span>
          <span>PANIC · Positive is Anode, Negative Is Cathode · OIL RIG</span>
        </div>
      </footer>

      {/* Slide-Over AQA Rules Quick Reference */}
      <RulesDrawer isOpen={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
