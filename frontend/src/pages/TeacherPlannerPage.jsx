import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, Download, Check, ArrowLeft, GraduationCap, 
  Sparkles, Printer, Copy, Clock, Layers, HelpCircle, BookOpen 
} from 'lucide-react';
import { TEACHER_LESSON_PLANS, SUPPORTED_LANGUAGES } from '../data/mockData';

export default function TeacherPlannerPage() {
  const [topic, setTopic] = useState('How Sound Travels (ध्वनि का संचरण)');
  const [grade, setGrade] = useState('Grade 5 (Primary)');
  const [languagePair, setLanguagePair] = useState('English + Hindi (द्विभाषी)');
  const [duration, setDuration] = useState('40 Minutes');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const activePlan = TEACHER_LESSON_PLANS[0];

  const handleCopyPlan = () => {
    navigator.clipboard.writeText(JSON.stringify(activePlan, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 800);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-amber-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-indigo-700 font-bold">Teacher Toolkit & Lesson Planner</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPlan}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied JSON!' : 'Copy Plan JSON'}
            </button>
            <button
              onClick={() => alert("Simulated: Bilingual Printable Worksheet downloaded as PDF!")}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download Worksheet PDF
            </button>
          </div>
        </div>

        {/* Title Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-bold border border-indigo-200 mb-2">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-700" />
            Module 03: Teacher Copilot & Lesson Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            AI Lesson Planner & Teacher Toolkit
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Eliminate repetitive prep work. Generate structured, culturally contextualized bilingual lesson plans and low-cost classroom activities tailored for primary school teachers.
          </p>
        </div>

        {/* Interactive Lesson Generator Form */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-10">
          <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Interactive Lesson Generator Parameters
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              LangChain Structured Output Engine
            </span>
          </div>

          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50/70 border-b border-slate-200">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Topic & Concept
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Target Grade Level
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option>Grade 3 (Foundational)</option>
                <option>Grade 4 (Primary)</option>
                <option>Grade 5 (Intermediate)</option>
                <option>Grade 6 (Upper Primary)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Language Pair
              </label>
              <select
                value={languagePair}
                onChange={(e) => setLanguagePair(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option>English + Hindi (द्विभाषी)</option>
                <option>English + Tamil (இருமொழி)</option>
                <option>English + Telugu (ద్విభాష)</option>
                <option>English + Marathi (द्विभाषिक)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Period Duration
              </label>
              <div className="flex gap-2">
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>30 Minutes</option>
                  <option>40 Minutes</option>
                  <option>60 Minutes</option>
                </select>
                <button
                  onClick={handleSimulateRegenerate}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-xs"
                >
                  {isGenerating ? 'Updating...' : 'Generate'}
                </button>
              </div>
            </div>
          </div>

          {/* Generated Structured Lesson Plan Display */}
          <div className="p-6 sm:p-10 space-y-8">
            
            {/* Header Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-50 via-white to-amber-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 block mb-1">
                  Generated NCERT-Aligned Bilingual Plan
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  {topic}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Tailored for {grade} • Duration: {duration}
                </p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-indigo-900 border border-indigo-200">
                  🌐 {languagePair}
                </span>
              </div>
            </div>

            {/* Bloom's Taxonomy Objectives */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                Target Learning Outcomes (Bloom's Cognitive Levels)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activePlan.objectives.map((obj, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                    <span className="font-bold text-amber-600">0{i + 1}.</span>
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Classroom Modules */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-600" />
                Classroom Execution Breakdown (40-Minute Flow)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePlan.sections.map((sec, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-amber-300 transition-all shadow-2xs">
                    <span className="text-xs font-bold text-amber-700 block mb-1.5">
                      {sec.title}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Offline Classroom Worksheet Simulation */}
            <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h5 className="text-sm font-bold text-amber-950 flex items-center gap-2">
                  <Printer className="w-4 h-4 text-amber-700" />
                  Printable Bilingual Student Activity Sheet
                </h5>
                <p className="text-xs text-amber-900 mt-1">
                  Ready to print or photocopy for schools with zero classroom internet access. Contains diagrams and bilingual fill-in-the-blanks.
                </p>
              </div>
              <button
                onClick={() => alert("Simulated: Bilingual Printable Worksheet PDF downloaded!")}
                className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-sm flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download PDF Sheet
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
