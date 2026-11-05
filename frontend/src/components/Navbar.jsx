import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  BookOpen, Globe, Sparkles, Menu, X, GraduationCap, 
  ChevronDown, Award, FileText, LineChart, Cpu 
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../data/mockData';

export default function Navbar({ currentLang, onSelectLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const selectedLanguageObj = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const navLinkClass = ({ isActive }) =>
    `text-xs sm:text-sm font-bold transition-all px-3 py-1.5 rounded-xl ${
      isActive
        ? 'bg-amber-50 text-amber-800 border border-amber-200 shadow-2xs'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 ring-2 ring-amber-100">
              <BookOpen className="h-5 w-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  BhashaSetu <span className="text-amber-600 font-extrabold text-sm px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200">AI</span>
                </span>
              </div>
              <p className="text-[11px] font-semibold text-slate-400 hidden sm:block">
                मातृभाषा शिक्षण सेतु • Vernacular Pedagogy Platform
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Routes */}
          <nav className="hidden lg:flex items-center gap-2 text-sm font-semibold">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/stories" className={navLinkClass}>
              Story Studio
            </NavLink>
            <NavLink to="/quiz" className={navLinkClass}>
              Quiz Arena
            </NavLink>
            <NavLink to="/youtube-rag" className={navLinkClass}>
              YouTube RAG
            </NavLink>
            <NavLink to="/lesson-planner" className={navLinkClass}>
              Lesson Planner
            </NavLink>
            <NavLink to="/progress" className={navLinkClass}>
              Analytics
            </NavLink>
            <NavLink to="/architecture" className={navLinkClass}>
              Architecture
            </NavLink>
          </nav>

          {/* Right Action: Language Switcher & CTA */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all border border-slate-200 shadow-2xs cursor-pointer"
                aria-label="Select Target Regional Language"
              >
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>{selectedLanguageObj.flag} {selectedLanguageObj.native} ({selectedLanguageObj.name})</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-1.5 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Select Vernacular Language
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1">
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onSelectLang(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? 'bg-amber-50 text-amber-800 font-bold border-l-4 border-amber-500'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span className="font-semibold">{lang.native}</span>
                          <span className="text-slate-400">({lang.name})</span>
                        </span>
                        {currentLang === lang.code && (
                          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Launch CTA */}
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-amber-600 to-orange-600 shadow-md shadow-orange-500/20 hover:shadow-orange-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              Try Story Studio
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase">Vernacular Language:</span>
            <select
              value={currentLang}
              onChange={(e) => onSelectLang(e.target.value)}
              className="text-xs font-semibold bg-slate-100 rounded-lg p-1.5 border border-slate-200 text-slate-800"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native} ({l.name})
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Home
            </NavLink>
            <NavLink
              to="/stories"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Story Studio
            </NavLink>
            <NavLink
              to="/quiz"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Quiz Arena
            </NavLink>
            <NavLink
              to="/youtube-rag"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100 text-rose-600 font-bold"
            >
              YouTube Vernacular RAG
            </NavLink>
            <NavLink
              to="/lesson-planner"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Teacher Toolkit & Lesson Planner
            </NavLink>
            <NavLink
              to="/progress"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Progress & Analytics
            </NavLink>
            <NavLink
              to="/architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-100"
            >
              Capstone Architecture
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
