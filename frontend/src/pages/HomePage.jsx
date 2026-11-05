import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Award, FileText, LineChart, Cpu, Sparkles, 
  ArrowRight, CheckCircle, Headphones, Heart, Zap, Compass 
} from 'lucide-react';
import YoutubeIcon from '../components/YoutubeIcon';
import Hero from '../components/Hero';
import ImpactMetrics from '../components/ImpactMetrics';
import LearningCycle from '../components/LearningCycle';
import AudioPedagogySection from '../components/AudioPedagogySection';

export default function HomePage({ currentLang, onSelectLang }) {
  const FEATURE_PORTALS = [
    {
      to: '/stories',
      title: 'AI Storytelling Studio',
      vernacular: 'कथा-आधारित संवादात्मक शिक्षण',
      icon: BookOpen,
      desc: 'Immersive stories with synchronized Indic text-to-speech audio, cultural folklore analogies, and chapter navigation.',
      badge: 'Interactive Audio',
      color: 'from-amber-500 to-orange-600',
      action: 'Launch Story Studio'
    },
    {
      to: '/quiz',
      title: 'AI Vernacular Quiz Arena',
      vernacular: 'प्रश्नोत्तरी व त्वरित फीडबैक',
      icon: Award,
      desc: 'Formative assessments in regional languages with instant audio feedback, streak counters, and gamified badges.',
      badge: 'Active Recall',
      color: 'from-orange-500 to-rose-600',
      action: 'Enter Quiz Arena'
    },
    {
      to: '/youtube-rag',
      title: 'YouTube Vernacular RAG',
      vernacular: 'वीडियो से मातृभाषा में प्रश्नोत्तरी',
      icon: YoutubeIcon,
      desc: 'Extract transcripts from English/Hindi educational lectures and query video concepts in your mother tongue with verified timestamps.',
      badge: 'Multi-Modal RAG',
      color: 'from-rose-600 to-red-700',
      action: 'Explore Video RAG'
    },
    {
      to: '/lesson-planner',
      title: 'Teacher Toolkit & Planner',
      vernacular: 'शिक्षक टूलकिट व पाठ योजना',
      icon: FileText,
      desc: 'Save 60+ minutes per day with structured 40-minute bilingual lesson plans, low-cost activities, and printable worksheets.',
      badge: 'Teacher Copilot',
      color: 'from-indigo-600 to-blue-700',
      action: 'Open Lesson Studio'
    },
    {
      to: '/progress',
      title: 'Learning Analytics & Insights',
      vernacular: 'प्रगति ट्रैकिंग व शिक्षण सुधार',
      icon: LineChart,
      desc: 'Monitor classroom comprehension patterns, regional language distribution, weak concept heatmaps, and FLN mastery.',
      badge: 'Dashboard',
      color: 'from-emerald-600 to-teal-700',
      action: 'View Progress Analytics'
    },
    {
      to: '/architecture',
      title: 'Capstone System Architecture',
      vernacular: 'सिस्टम डिजाइन व तकनीकी विवरण',
      icon: Cpu,
      desc: 'Deep-dive into the MERN + Flask + LangChain technical architecture, data flows, and Indic AI model integration.',
      badge: 'Engineering Docs',
      color: 'from-purple-600 to-violet-800',
      action: 'Explore System Design'
    }
  ];

  return (
    <div>
      {/* Hero Section with Live Concept Vernacular Adapter */}
      <Hero currentLang={currentLang} onSelectLang={onSelectLang} />

      {/* Dedicated Feature Portals Launcher */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Platform Feature Hub
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Explore Dedicated Educational Modules
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Each core capability of BhashaSetu AI has a dedicated interactive workspace tailored for students, teachers, and capstone evaluators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURE_PORTALS.map((portal, idx) => {
              const Icon = portal.icon;
              return (
                <div
                  key={idx}
                  className="group p-6 sm:p-8 rounded-3xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${portal.color} text-white shadow-md shadow-orange-500/15 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200">
                        {portal.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
                      {portal.title}
                    </h3>
                    <span className="text-xs text-amber-800 font-semibold block mb-3">
                      {portal.vernacular}
                    </span>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {portal.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200">
                    <Link
                      to={portal.to}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-bold text-xs bg-white group-hover:bg-amber-500 group-hover:text-white text-slate-800 border border-slate-200 group-hover:border-amber-500 shadow-2xs transition-all"
                    >
                      <span>{portal.action}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6-Step End-to-End Pedagogical Learning Cycle */}
      <LearningCycle />

      {/* Vernacular Audio & Speech Pedagogy for Primary Learners */}
      <AudioPedagogySection />

      {/* Foundational Learning Metrics & Target Personas */}
      <ImpactMetrics />
    </div>
  );
}
