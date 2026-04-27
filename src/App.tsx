import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  Plus, 
  Minus, 
  Target, 
  ArrowRight, 
  Loader2, 
  RefreshCw, 
  ChevronRight,
  Lightbulb,
  Zap,
  AlertTriangle,
  TrendingUp,
  Award
} from 'lucide-react';
import { analyzeDecision } from './services/geminiService';
import { DecisionAnalysis } from './types';

type Tab = 'breaker' | 'proscons' | 'comparison' | 'swot';

export default function App() {
  const [decision, setDecision] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DecisionAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('breaker');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!decision.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzeDecision(decision);
      setResult(data);
      setActiveTab('breaker');
    } catch (err) {
      console.error(err);
      setError('I encountered a mental block. Could you try rephrasing your decision?');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDecision('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="border-b-2 border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={handleReset}>
            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Scale size={24} />
            </div>
            <h1 className="text-2xl font-black tracking-tight">Tie Breaker<span className="text-indigo-600">.ai</span></h1>
          </div>
          {result && (
            <button 
              onClick={handleReset}
              className="px-6 py-2 rounded-full bg-rose-500 text-white text-sm font-bold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all active:scale-95 flex items-center gap-2"
            >
              <Plus size={16} />
              New Decision
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {!result && !loading ? (
            <motion.div 
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto text-center space-y-10"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900">
                  Cut through the <span className="text-indigo-600">indecision.</span>
                </h2>
                <p className="text-lg text-gray-500 max-w-lg mx-auto leading-relaxed">
                  Provide your dilemma, and I'll analyze every angle to help you find the way forward.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="relative group">
                <textarea
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  placeholder="Should I start a new career in AI or stick with my current steady path?"
                  className="w-full h-40 p-6 pt-10 text-xl md:text-2xl bg-white border-2 border-slate-200 rounded-3xl shadow-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300 resize-none font-medium"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                />
                <div className="absolute top-4 left-6 text-[10px] uppercase tracking-widest font-black text-slate-400">
                  Your Decision
                </div>
                <button 
                  type="submit"
                  disabled={!decision.trim()}
                  className="absolute bottom-4 right-4 bg-indigo-600 text-white px-7 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:bg-slate-200 disabled:shadow-none disabled:cursor-not-allowed transform active:scale-95"
                >
                  Analyze
                  <ArrowRight size={20} />
                </button>
              </form>

              <div className="flex flex-wrap justify-center gap-3">
                {['Buy or Rent?', 'Career Change?', 'Apple vs Android', 'Move to Europe?'].map((ex) => (
                  <button
                    key={ex}
                    onClick={() => { setDecision(ex); }}
                    className="text-xs font-bold uppercase tracking-widest px-4 py-2 bg-white text-slate-500 border-2 border-slate-200 rounded-full hover:border-indigo-600 hover:text-indigo-600 transition-all"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 space-y-6"
            >
              <div className="relative">
                <Loader2 className="animate-spin text-indigo-600" size={64} strokeWidth={3} />
                <Scale className="absolute inset-0 m-auto text-slate-300" size={24} />
              </div>
              <div className="text-center space-y-2">
                <p className="text-2xl font-black text-slate-900 uppercase tracking-tight">Weighing Paths</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Running SWOT & finding the tie breaker</p>
              </div>
            </motion.div>
          ) : result ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Question Header */}
              <div className="bg-white rounded-[2rem] p-8 border-4 border-indigo-600 shadow-2xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-black text-indigo-400 mb-1">Active Dilemma</div>
                  <h2 className="text-3xl font-black text-slate-800 leading-tight">"{decision}"</h2>
                </div>
                <div className="hidden md:flex flex-col items-end pl-8 border-l-2 border-slate-100">
                  <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Analysis Core</span>
                  <span className="text-5xl font-black text-indigo-600">AI</span>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 bg-slate-200/50 p-1.5 rounded-2xl w-fit mx-auto md:mx-0 overflow-x-auto no-scrollbar border border-slate-200">
                {[
                  { id: 'breaker', label: 'Tie Breaker', icon: Scale },
                  { id: 'proscons', label: 'Pros & Cons', icon: Award },
                  { id: 'comparison', label: 'Comparison', icon: RefreshCw, hidden: !result.comparison },
                  { id: 'swot', label: 'SWOT', icon: TrendingUp },
                ].filter(t => !t.hidden).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as Tab)}
                    className={`
                      px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap
                      ${activeTab === tab.id 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}
                    `}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content Area */}
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'breaker' && (
                    <motion.div 
                      key="tab-breaker"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-indigo-600 rounded-[2.5rem] p-8 md:p-16 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden"
                    >
                      <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-500 rounded-full opacity-30 blur-3xl animate-pulse" />
                      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-400 rounded-full opacity-20 blur-3xl" />
                      
                      <div className="space-y-12 relative z-10">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-black uppercase tracking-[0.2em] opacity-80">Tie Breaker Verdict</h3>
                          <div className="flex gap-1.5">
                            <div className="w-10 h-1 bg-white rounded-full"></div>
                            <div className="w-10 h-1 bg-white opacity-30 rounded-full"></div>
                            <div className="w-10 h-1 bg-white opacity-30 rounded-full"></div>
                          </div>
                        </div>
                        
                        <div className="space-y-6">
                          <p className="text-4xl md:text-6xl font-black leading-tight tracking-tight italic">
                            {result.tieBreaker.recommendation}
                          </p>
                          <p className="text-lg md:text-xl font-medium opacity-90 leading-relaxed max-w-4xl">
                            {result.tieBreaker.reasoning}
                          </p>
                        </div>

                        <div className="pt-8 flex items-center gap-4">
                          <span className="text-xs font-black tracking-widest px-4 py-2 bg-white/10 rounded-full border border-white/20">AI-RECOMMENDED PATH</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'proscons' && (
                    <motion.div 
                      key="tab-proscons"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="grid md:grid-cols-2 gap-8"
                    >
                      <div className="bg-emerald-50 rounded-[2.5rem] p-10 border-2 border-emerald-100 space-y-8 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                          <h3 className="font-black uppercase tracking-widest text-sm text-emerald-700">Pros</h3>
                        </div>
                        <ul className="space-y-5">
                          {result.prosCons.pros.map((pro, i) => (
                            <li key={i} className="flex gap-4 items-start">
                              <span className="text-2xl leading-none text-emerald-500 font-black font-mono">+</span>
                              <p className="text-slate-700 leading-relaxed font-bold">{pro}</p>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-rose-50 rounded-[2.5rem] p-10 border-2 border-rose-100 space-y-8 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-rose-500 rounded-full" />
                          <h3 className="font-black uppercase tracking-widest text-sm text-rose-700">Cons</h3>
                        </div>
                        <ul className="space-y-5">
                          {result.prosCons.cons.map((con, i) => (
                            <li key={i} className="flex gap-4 items-start">
                              <span className="text-2xl leading-none text-rose-500 font-black font-mono">-</span>
                              <p className="text-slate-700 leading-relaxed font-bold">{con}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'comparison' && result.comparison && (
                      <div className="bg-white border-2 border-slate-200 rounded-[2.5rem] overflow-hidden shadow-lg">
                        <div className="p-6 bg-slate-50 border-b-2 border-slate-100">
                          <h3 className="font-black uppercase tracking-widest text-xs text-slate-400">Side-by-Side Comparison</h3>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <thead>
                              <tr>
                                <th className="p-6 text-[10px] uppercase tracking-widest font-black text-slate-400">Criteria</th>
                                {result.comparison.options.map((opt, i) => (
                                  <th key={i} className="p-6 font-black text-slate-900 border-l-2 border-slate-100 bg-indigo-50/30">
                                    {opt}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {result.comparison.criteria.map((cr, i) => (
                                <tr key={i} className="border-t-2 border-slate-100 hover:bg-slate-50 transition-colors">
                                  <td className="p-6 text-xs font-black text-slate-500 uppercase tracking-tight">
                                    {cr.name}
                                  </td>
                                  {cr.values.map((val, vi) => (
                                    <td key={vi} className="p-6 text-slate-700 border-l-2 border-slate-100 text-sm font-medium leading-relaxed">
                                      {val}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                  )}

                  {activeTab === 'swot' && (
                    <motion.div 
                      key="tab-swot"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="bg-white rounded-[2.5rem] p-10 border-2 border-slate-200 shadow-xl"
                    >
                      <h3 className="font-black text-slate-900 mb-8 uppercase text-xs tracking-[0.3em] text-center">AI SWOT Analysis</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-sky-50 p-6 rounded-[2rem] border-2 border-sky-100 transition-all hover:scale-[1.02]">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-sky-600 mb-3">
                            Strengths
                          </div>
                          <ul className="space-y-2">
                            {result.swot.strengths.map((item, i) => (
                              <li key={i} className="text-slate-700 text-xs font-bold leading-relaxed flex items-start gap-2">
                                <div className="w-1 h-1 bg-sky-400 rounded-full mt-1.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-orange-50 p-6 rounded-[2rem] border-2 border-orange-100 transition-all hover:scale-[1.02]">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-600 mb-3">
                            Weaknesses
                          </div>
                          <ul className="space-y-2">
                            {result.swot.weaknesses.map((item, i) => (
                              <li key={i} className="text-slate-700 text-xs font-bold leading-relaxed flex items-start gap-2">
                                <div className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-[2rem] border-2 border-purple-100 transition-all hover:scale-[1.02]">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-purple-600 mb-3">
                            Opportunities
                          </div>
                          <ul className="space-y-2">
                            {result.swot.opportunities.map((item, i) => (
                              <li key={i} className="text-slate-700 text-xs font-bold leading-relaxed flex items-start gap-2">
                                <div className="w-1 h-1 bg-purple-400 rounded-full mt-1.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-pink-50 p-6 rounded-[2rem] border-2 border-pink-100 transition-all hover:scale-[1.02]">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-pink-600 mb-3">
                            Threats
                          </div>
                          <ul className="space-y-2">
                            {result.swot.threats.map((item, i) => (
                              <li key={i} className="text-slate-700 text-xs font-bold leading-relaxed flex items-start gap-2">
                                <div className="w-1 h-1 bg-pink-400 rounded-full mt-1.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-3">
                  <AlertTriangle size={20} />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t-2 border-slate-100 mt-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          <div className="flex flex-wrap justify-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Financial: Positive</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-rose-400 shadow-sm"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Personal: Neutral</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-indigo-400 shadow-sm"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Growth: High</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 opacity-40">
            <div className="flex items-center gap-2">
              <Scale size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Tie Breaker . AI Engine</span>
            </div>
            <p className="text-[10px] font-bold text-center md:text-right max-w-sm uppercase tracking-wider">
              Objective Framework Supplementing Intuition
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
