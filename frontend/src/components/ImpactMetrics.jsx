import React from 'react';
import { Languages, Zap, Heart, Clock, CheckCircle, Award } from 'lucide-react';
import { IMPACT_METRICS } from '../data/mockData';

const STAT_ICONS = {
  Languages,
  Zap,
  Heart,
  Clock
};

export default function ImpactMetrics() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200 mb-3">
            <Award className="w-3.5 h-3.5 text-emerald-700" />
            Social & Educational Impact
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Targeting India’s Foundational Learning Crisis
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            According to national education surveys, when primary instruction shifts from an unfamiliar classroom language to the home mother tongue, comprehension and classroom attendance skyrocket.
          </p>
        </div>

        {/* 4 Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {IMPACT_METRICS.map((metric, i) => {
            const Icon = STAT_ICONS[metric.icon] || Zap;
            return (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm text-center flex flex-col items-center justify-center hover:border-amber-400 transition-colors"
              >
                <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 mb-3">
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-1">
                  {metric.value}
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-500 max-w-[180px]">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Classroom Personas Banner */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
              <span className="text-2xl mb-2 block">👧👦</span>
              <h4 className="text-lg font-bold mb-2">Primary Students</h4>
              <p className="text-xs text-amber-50 leading-relaxed">
                Overcome fear of english-medium textbooks. Grasp difficult science and math concepts through playful stories narrated in their familiar home tongue.
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
              <span className="text-2xl mb-2 block">👩‍🏫</span>
              <h4 className="text-lg font-bold mb-2">Rural & Government Teachers</h4>
              <p className="text-xs text-amber-50 leading-relaxed">
                Save hours of manual preparation. Generate instant bilingual lesson plans, localized cultural analogies, and formative quizzes with one voice prompt.
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
              <span className="text-2xl mb-2 block">🏫</span>
              <h4 className="text-lg font-bold mb-2">Multilingual Learning Centers</h4>
              <p className="text-xs text-amber-50 leading-relaxed">
                Accommodate classrooms with migrant children speaking 3+ different mother tongues without requiring 3 separate specialized language teachers.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
