import React, { useState } from 'react';
import { Layers, Server, Cpu, Database, ArrowRight, Code2, Check, Sparkles } from 'lucide-react';
import { CAPSTONE_SYSTEM_ARCHITECTURE } from '../data/mockData';

export default function CapstoneArchitecture() {
  const [activeTier, setActiveTier] = useState(0);

  return (
    <section id="capstone-architecture" className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 text-xs font-bold border border-indigo-800 mb-3">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            Engineering & System Design
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Capstone Technical Architecture: MERN + Flask + LangChain
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Engineered as a high-performance decoupled architecture separating student/teacher web presentation, transactional REST operations, and high-throughput Generative AI processing.
          </p>
        </div>

        {/* Visual Pipeline Flow Chart */}
        <div className="bg-slate-950/80 rounded-3xl p-6 sm:p-8 border border-slate-800 mb-12 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Full-Duplex End-to-End Capstone Request Cycle
            </span>
            <span className="text-[11px] font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
              Microservices Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            
            {/* Step 1: Client */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                Step 1: Client
              </span>
              <h4 className="text-sm font-bold text-white mb-1">React 19 + Vite</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Captures teacher prompt / student voice, renders dynamic vernacular scripts & quizzes.
              </p>
            </div>

            {/* Step 2: Express Gateway */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                Step 2: Backend API
              </span>
              <h4 className="text-sm font-bold text-white mb-1">Node & Express Gateway</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Handles auth, JWT sessions, routes queries to Flask GenAI worker, caches results.
              </p>
            </div>

            {/* Step 3: Flask & LangChain */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Step 3: GenAI Pipeline
              </span>
              <h4 className="text-sm font-bold text-white mb-1">Flask + LangChain</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Orchestrates LCEL chains, few-shot cultural prompts, age-graded vocabulary filters.
              </p>
            </div>

            {/* Step 4: MongoDB & Models */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-1">
                Step 4: Persistence
              </span>
              <h4 className="text-sm font-bold text-white mb-1">MongoDB Atlas</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stores student mastery progress, weak concept graphs, and teacher lesson libraries.
              </p>
            </div>

          </div>
        </div>

        {/* 4 Architectural Layers Detailed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPSTONE_SYSTEM_ARCHITECTURE.map((arch, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTier(idx)}
              className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                activeTier === idx
                  ? 'bg-slate-800/90 border-amber-500/80 shadow-xl shadow-amber-500/10 scale-[1.02]'
                  : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-gradient-to-r ${arch.color} text-white`}>
                  {arch.badge}
                </span>
                <span className="text-xs font-mono text-slate-500">Tier 0{idx + 1}</span>
              </div>

              <h3 className="text-base font-bold text-white mb-1">
                {arch.tier}
              </h3>
              <p className="text-xs font-mono text-amber-300 mb-4">
                {arch.tech}
              </p>

              <ul className="space-y-2 text-xs text-slate-300">
                {arch.details.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Flask + LangChain Code Preview */}
        <div className="mt-12 bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-slate-300">
                flask_app/chains/vernacular_adapter.py (LangChain LCEL Preview)
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">Python 3.11</span>
          </div>

          <pre className="font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto leading-relaxed p-2">
{`from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from langchain_google_genai import ChatGoogleGenerativeAI

# Vernacular Pedagogy Chain: Adapts concepts into child's mother tongue
pedagogy_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are BhashaSetu, an AI Vernacular Pedagogue for Indian primary schools. "
               "DO NOT translate literally. Ground explanations in rural/local cultural metaphors "
               "(e.g. earthen pot, well, kites, mango trees) calibrated for grade {grade_level}."),
    ("user", "Explain concept '{concept}' to a student speaking '{target_language}'. "
             "Provide: 1) Cultural story metaphor, 2) Simple vernacular explanation, "
             "3) Bilingual anchor vocabulary cards, 4) 3 formative quiz questions.")
])

model = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0.3)
vernacular_chain = pedagogy_prompt | model | JsonOutputParser()`}
          </pre>
        </div>

      </div>
    </section>
  );
}
