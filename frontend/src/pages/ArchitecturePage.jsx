import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Cpu, ArrowLeft, Server, Database, Code2, Layers, 
  Check, Terminal, ShieldCheck, Zap 
} from 'lucide-react';
import { CAPSTONE_SYSTEM_ARCHITECTURE } from '../data/mockData';

export default function ArchitecturePage() {
  const [activeTab, setActiveTab] = useState('pipeline'); // 'pipeline', 'api', 'code'

  const API_ENDPOINTS = [
    { method: 'POST', path: '/api/v1/adapt/concept', desc: 'Accepts curriculum textbook string & grade, returns culturally grounded vernacular explanation and vocabulary anchors', service: 'Flask + LangChain' },
    { method: 'POST', path: '/api/v1/stories/generate', desc: 'Generates episodic illustrated story chapters with speech synthesis SSML markup', service: 'Flask + LangChain' },
    { method: 'POST', path: '/api/v1/assessment/generate', desc: 'Generates 3-5 Bloom’s taxonomy questions with instant vernacular explanations and hints', service: 'Flask + LangChain' },
    { method: 'GET', path: '/api/v1/lessons/:teacherId', desc: 'Retrieves saved bilingual lesson plans and printable worksheet history', service: 'Express + MongoDB' },
    { method: 'POST', path: '/api/v1/analytics/quiz-result', desc: 'Records student attempt, updates concept weak-point heatmaps, triggers remedial suggestions', service: 'Express + MongoDB' },
  ];

  return (
    <div className="py-10 bg-slate-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Link to="/" className="hover:text-amber-400 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-amber-400 font-bold">Capstone System Architecture</span>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-slate-800 px-3 py-1 rounded-xl border border-slate-700">
            MERN + Flask + LangChain
          </span>
        </div>

        {/* Title Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 text-xs font-bold border border-indigo-800 mb-2">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            Engineering & Technical Specifications
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            System Architecture: MERN + Flask + LangChain
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            A scalable decoupled architecture connecting the high-performance React 19 client with an Express API gateway and a specialized Python Flask GenAI microservice.
          </p>

          {/* Sub-tabs */}
          <div className="mt-8 flex gap-2">
            <button
              onClick={() => setActiveTab('pipeline')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'pipeline' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              System Tiers & Pipeline
            </button>
            <button
              onClick={() => setActiveTab('api')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'api' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              REST API Contract
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'code' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              LangChain LCEL Pipeline Code
            </button>
          </div>
        </div>

        {/* TAB 1: System Tiers */}
        {activeTab === 'pipeline' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAPSTONE_SYSTEM_ARCHITECTURE.map((arch, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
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
                </div>
              ))}
            </div>

            {/* Microservice Communication Flow */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-2">
                Decoupled Microservice Topology
              </h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Why separate Node/Express and Flask? The Node.js layer handles ultra-fast event-driven client I/O, WebSockets for audio streaming, and MongoDB transactions, while the Flask microservice acts as an isolated GenAI worker executing LangChain prompt pipelines and Indic model calls without blocking user sessions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="text-amber-400 font-bold mb-1">Client Layer (Port 5173)</div>
                  <div className="text-slate-400">React 19, Vite, Tailwind CSS, Web Speech API</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="text-indigo-400 font-bold mb-1">API Gateway (Port 5000)</div>
                  <div className="text-slate-400">Express.js, JWT, Rate Limiting, Mongo Driver</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="text-emerald-400 font-bold mb-1">GenAI Service (Port 8000)</div>
                  <div className="text-slate-400">Python 3.11, Flask, LangChain LCEL, Indic TTS</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: API Contract */}
        {activeTab === 'api' && (
          <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden">
            <div className="p-6 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white mb-1">
                Capstone REST API Specification
              </h3>
              <p className="text-xs text-slate-400">
                Inter-service endpoints shared between Express Gateway and Flask GenAI microservice
              </p>
            </div>

            <div className="divide-y divide-slate-800">
              {API_ENDPOINTS.map((ep, i) => (
                <div key={i} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        ep.method === 'POST' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {ep.method}
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-white font-bold">{ep.path}</span>
                    </div>
                    <p className="text-xs text-slate-400">{ep.desc}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-slate-400 border border-slate-800 shrink-0 self-start sm:self-center">
                    {ep.service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: LangChain LCEL Code */}
        {activeTab === 'code' && (
          <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-mono text-slate-300">
                  bhashasetu-genai/chains/pedagogy_adapter.py
                </span>
              </div>
              <span className="text-xs font-mono text-amber-400">Python 3.11 • LangChain 0.2+</span>
            </div>

            <pre className="font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto leading-relaxed p-2">
{`from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field

class VernacularAdaptationSchema(BaseModel):
    cultural_analogy: str = Field(description="Authentic Indian rural/local metaphor")
    vernacular_explanation: str = Field(description="Concept explained in child's mother tongue")
    key_terms: list[dict] = Field(description="Bilingual vocabulary mapping")
    formative_questions: list[dict] = Field(description="3 Bloom's taxonomy check questions")

# LangChain LCEL Pipeline
parser = JsonOutputParser(pydantic_object=VernacularAdaptationSchema)

prompt = ChatPromptTemplate.from_messages([
    ("system", 
     "You are BhashaSetu, an AI vernacular pedagogue for Indian primary schools. "
     "DO NOT provide literal word-for-word translations. Ground all explanations in indigenous "
     "cultural metaphors (e.g. earthen pots, monsoons, village banyan trees) calibrated for grade {grade}.\\n"
     "{format_instructions}"),
    ("user", 
     "Adapt the following curriculum topic into '{target_language}':\\n"
     "Topic: {topic}\\nTextbook Excerpt: {textbook_excerpt}")
]).partial(format_instructions=parser.get_format_instructions())

llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0.3)
vernacular_chain = prompt | llm | parser`}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
