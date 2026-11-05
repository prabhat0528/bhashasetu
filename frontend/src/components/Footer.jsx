import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, GraduationCap } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../data/mockData';

export default function Footer({ currentLang, onSelectLang }) {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                <BookOpen className="h-5 w-5 stroke-[2.2]" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                BhashaSetu <span className="text-amber-500">AI</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              An AI-Powered Vernacular Pedagogy and Real-Time Translation Platform for Mother-Tongue-Based Education. Bridging classroom concepts to foundational understanding using Generative AI.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">React 19 + Vite</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">Tailwind CSS</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">MERN Stack</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">Flask + LangChain</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">Indic TTS/STT</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Dedicated Pages
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-amber-400 transition-colors">
                  AI Storytelling Studio
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-amber-400 transition-colors">
                  AI Vernacular Quiz Arena
                </Link>
              </li>
              <li>
                <Link to="/youtube-rag" className="hover:text-amber-400 transition-colors">
                  YouTube Vernacular RAG
                </Link>
              </li>
              <li>
                <Link to="/lesson-planner" className="hover:text-amber-400 transition-colors">
                  Teacher Toolkit & Lesson Planner
                </Link>
              </li>
              <li>
                <Link to="/progress" className="hover:text-amber-400 transition-colors">
                  Learning Analytics Dashboard
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="hover:text-amber-400 transition-colors">
                  Capstone System Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Supported Indic Languages */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Vernacular Languages
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => onSelectLang(l.code)}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                    currentLang === l.code
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {l.native}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
              Designed in alignment with India's National Education Policy (NEP 2020) for early foundational mother-tongue learning.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-400">
            © 2026 BhashaSetu AI Capstone Project. Built for Mother-Tongue-Based Multilingual Education.
          </p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
            <span>for Bharat's Children & Educators</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
