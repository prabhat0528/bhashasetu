import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, BookOpen, CheckCircle, Languages, Layers, Lightbulb, GraduationCap } from 'lucide-react';
import { HERO_HEADLINES, QUICK_ADAPTER_EXAMPLES, SUPPORTED_LANGUAGES } from '../data/mockData';

export default function Hero({ currentLang, onSelectLang }) {
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const [selectedExampleId, setSelectedExampleId] = useState('photosynthesis');

  // Rotate through headlines every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIdx((prev) => (prev + 1) % HERO_HEADLINES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const activeExample = QUICK_ADAPTER_EXAMPLES.find(ex => ex.id === selectedExampleId) || QUICK_ADAPTER_EXAMPLES[0];
  const langKey = activeExample.vernacularAdaptations[currentLang] ? currentLang : 'hi';
  const adaptation = activeExample.vernacularAdaptations[langKey] || activeExample.vernacularAdaptations['hi'];
  const activeLangMeta = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  return (
    <section className="relative overflow-hidden pt-12 pb-24 bg-gradient-to-b from-amber-50/70 via-white to-slate-50 border-b border-slate-200">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-amber-300/25 via-orange-300/20 to-indigo-400/20 blur-3xl pointer-events-none rounded-full -z-10" />
      <div className="absolute top-0 right-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-amber-300/80 shadow-xs backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-amber-950 tracking-wide">
              AI-Powered Vernacular Pedagogy & Real-Time Mother-Tongue Learning
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
              Capstone GenAI
            </span>
          </div>
        </div>

        {/* Dynamic Headline Area with Generous Spacing */}
        <div className="text-center max-w-5xl mx-auto mb-14">
          <div className="min-h-[5.5rem] sm:min-h-[7rem] lg:min-h-[8.5rem] flex items-center justify-center px-2 mb-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight transition-all duration-500 ease-out">
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-800 bg-clip-text text-transparent">
                {HERO_HEADLINES[headlineIdx].text}
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Bridging foundational education across India's regional languages. Moving beyond literal translation to 
            <strong className="text-slate-900 font-bold"> age-graded cultural pedagogy</strong>, <strong className="text-slate-900 font-bold">interactive storytelling</strong>, and <strong className="text-slate-900 font-bold">teacher co-piloting</strong> powered by MERN, Flask & LangChain.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-700 shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              Launch Story Studio
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 shadow-xs hover:border-slate-400 transition-all cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-orange-600" />
              Take Vernacular Quiz
            </Link>
          </div>
        </div>

        {/* Live Interactive Concept Adapter Card */}
        <div className="mt-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200 overflow-hidden">
            
            {/* Widget Header with Example Selector */}
            <div className="bg-slate-900 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    Live Concept Vernacular Adapter Preview
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Live Simulation
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Compare dry textbook definitions with culturally adapted regional explanations
                  </p>
                </div>
              </div>

              {/* Topic Selector Pills */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-800 p-1.5 rounded-xl border border-slate-700 self-start sm:self-auto">
                {QUICK_ADAPTER_EXAMPLES.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setSelectedExampleId(ex.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedExampleId === ex.id
                        ? 'bg-amber-500 text-slate-950 shadow-xs font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                    }`}
                  >
                    {ex.topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Screen Comparison: Textbook vs AI Vernacular Pedagogy */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              
              {/* Left Column: Traditional Textbook English */}
              <div className="p-6 sm:p-8 bg-slate-50/70 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                      Standard Classroom Delivery
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {activeExample.subject}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-slate-800 mb-3">
                    {activeExample.topic}
                  </h4>
                  
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 text-slate-600 text-sm italic leading-relaxed shadow-2xs mb-4">
                    "{activeExample.textbookSnippet}"
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                    <span className="text-base shrink-0">⚠️</span>
                    <p className="leading-relaxed">
                      <strong>The Problem:</strong> Jargon and unfamiliar Western metaphors leave 60%+ of rural primary students confused, lowering classroom retention and confidence.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-400">
                  <span>Literal Translation: Fails comprehension</span>
                  <span className="text-slate-500 font-mono">Word-to-Word ❌</span>
                </div>
              </div>

              {/* Right Column: BhashaSetu Vernacular Pedagogy Adapter */}
              <div className="p-6 sm:p-8 bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      BhashaSetu AI Adapter ({activeLangMeta.native})
                    </span>
                    <span className="text-xs font-bold text-amber-700">
                      Grade-Adapted Pedagogy
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    {adaptation.title}
                  </h4>

                  {/* Cultural Metaphor Callout */}
                  <div className="p-4 rounded-2xl bg-amber-100/70 border border-amber-300 text-amber-950 text-sm font-medium leading-relaxed mb-4 shadow-2xs">
                    <span className="block text-[11px] font-bold uppercase text-amber-800 mb-1 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> Cultural Story Analogy:
                    </span>
                    "{adaptation.analogy}"
                  </div>

                  {/* Vernacular Explanation */}
                  <p className="text-slate-700 text-sm leading-relaxed mb-5">
                    {adaptation.explanation}
                  </p>

                  {/* Bilingual Key Terms */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Key Vocabulary Anchor Cards:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {adaptation.keyTerms.map((term, i) => (
                        <div key={i} className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs">
                          <span className="font-semibold text-slate-900">{term.vern}</span>
                          <span className="text-slate-400 ml-1.5 text-[11px]">({term.en})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-emerald-600" /> Cultural & Contextualized Pedagogy
                  </span>
                  <Link to="/stories" className="text-amber-700 hover:text-amber-800 font-bold flex items-center gap-1">
                    Full Story Studio →
                  </Link>
                </div>
              </div>

            </div>

            {/* Bottom Language Switcher Bar */}
            <div className="bg-slate-100/90 px-6 py-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <span className="font-semibold flex items-center gap-1.5">
                <Languages className="w-4 h-4 text-indigo-600" />
                Switch Language for this Demo:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => onSelectLang(l.code)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                      currentLang === l.code
                        ? 'bg-amber-600 text-white font-bold shadow-2xs'
                        : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
