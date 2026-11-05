import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LineChart, ArrowLeft, Users, TrendingUp, AlertTriangle, 
  CheckCircle2, Sparkles, BookOpen, Layers, Globe 
} from 'lucide-react';

export default function AnalyticsPage() {
  const WEAK_CONCEPTS = [
    { concept: 'Photosynthesis (Chlorophyll role)', score: '48% grasp', risk: 'High', advice: 'Reinforce with leaf color sunlight activity' },
    { concept: 'Fractions (Part-to-whole partition)', score: '62% grasp', risk: 'Medium', advice: 'Use round roti / chapati division game' },
    { concept: 'Gravity (Free fall)', score: '84% grasp', risk: 'Low', advice: 'Concept well understood via falling mango story' },
  ];

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-amber-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-emerald-700 font-bold">Progress & Learning Analytics</span>
          </div>
          <span className="text-xs font-mono text-slate-500 bg-white px-3 py-1 rounded-xl border border-slate-200">
            Class 4-B Dashboard • Term 1
          </span>
        </div>

        {/* Title Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200 mb-2">
            <LineChart className="w-3.5 h-3.5 text-emerald-700" />
            Module 06: Progress Tracking & Remediation Loop
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Vernacular Learning Insights & Analytics
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Real-time diagnostics for teachers and educators. Identifies where language barriers impede comprehension and recommends targeted vernacular remedial stories.
          </p>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Class Size</span>
              <Users className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-3xl font-black text-slate-900">42</div>
            <p className="text-xs text-slate-500 mt-1">Foundational learners active</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Mother Tongues</span>
              <Globe className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-black text-slate-900">3 Dialects</div>
            <p className="text-xs text-slate-500 mt-1">Hindi (55%), Bhojpuri (25%), Maithili (20%)</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Comprehension Lift</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-black text-emerald-600">+38%</div>
            <p className="text-xs text-slate-500 mt-1">Higher recall vs English-only</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Quizzes Completed</span>
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-3xl font-black text-slate-900">184</div>
            <p className="text-xs text-slate-500 mt-1">Formative assessments passed</p>
          </div>
        </div>

        {/* Weak Concept Heatmap & AI Remediation Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          {/* Left: Misconception Tracker */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Classroom Conceptual Bottleneck Heatmap
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Concepts where students frequently selected incorrect options due to complex terminology
            </p>

            <div className="space-y-4">
              {WEAK_CONCEPTS.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.concept}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Recommended Remedy: {item.advice}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-bold text-slate-700">{item.score}</span>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${
                      item.risk === 'High' ? 'bg-rose-100 text-rose-800' :
                      item.risk === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {item.risk} Priority
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Automated Remediation Recommendation Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                AI Remediation Trigger
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Suggested Tomorrow Plan
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Based on today's quiz errors on <strong>Photosynthesis</strong>, BhashaSetu has automatically generated a 10-minute remedial village banyan tree story in Hindi + Bhojpuri for tomorrow's morning circle.
              </p>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 text-xs text-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-amber-300">Target Learners:</span>
                  <span>14 students</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-amber-300">Format:</span>
                  <span>Audio Folktale (5 mins) + 3 Oral Questions</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-400">Loop: Quiz ➔ Remediation</span>
              <Link
                to="/lesson-planner"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all cursor-pointer"
              >
                Load Remedial Plan →
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
