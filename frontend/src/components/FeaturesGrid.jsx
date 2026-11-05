import React from 'react';
import { BookOpen, Sparkles, Award, FileText, Languages, Brain, Users, Compass } from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Vernacular Pedagogy Engine',
    vernacular: 'मातृभाषा अनुकूलन इंजन',
    desc: 'Bypasses crude word-for-word translation. Replaces alien Western textbook analogies with authentic Indian cultural contexts (e.g. earthen pots, monsoons, village banyan trees).',
    color: 'from-amber-500 to-orange-600',
    tag: 'Core Innovation'
  },
  {
    icon: BookOpen,
    title: 'Interactive AI Storytelling Mode',
    vernacular: 'कथा-आधारित संवादात्मक शिक्षण',
    desc: 'Transforms complex curriculum concepts into serialized, illustrated folklore narratives with expressive audio voiceovers for children.',
    color: 'from-orange-500 to-rose-600',
    tag: 'Engagement'
  },
  {
    icon: Award,
    title: 'Automated Vernacular Assessment',
    vernacular: 'मातृभाषा में प्रश्नोत्तरी व त्वरित फीडबैक',
    desc: 'Generates age-appropriate quizzes with instant audio-visual explanations in the regional language, eliminating fear of examinations.',
    color: 'from-emerald-500 to-teal-600',
    tag: 'Formative AI'
  },
  {
    icon: FileText,
    title: 'Teacher Toolkit & Lesson Planner',
    vernacular: 'शिक्षक टूलकिट व पाठ योजना',
    desc: 'Reduces repetitive prep time by automatically compiling structured 40-minute bilingual lesson plans, low-cost activities, and classroom games.',
    color: 'from-blue-600 to-indigo-700',
    tag: 'Teacher Copilot'
  },
  {
    icon: Brain,
    title: 'Multi-Grade Cognitive Simplifier',
    vernacular: 'आयु व समझ अनुसार सरलीकरण',
    desc: 'Calibrates Bloom’s taxonomy and vocabulary difficulty dynamically: Grade 3 receives playful rhymes while Grade 7 receives foundational scientific logic.',
    color: 'from-purple-600 to-violet-700',
    tag: 'Adaptive'
  },
  {
    icon: Languages,
    title: 'Bilingual Bridge Pedagogy',
    vernacular: 'द्विभाषी पुल: मातृभाषा से अंग्रेजी',
    desc: 'Acts as a natural transition bridge: ensures children master the concept in their mother tongue while simultaneously learning standard English technical terms.',
    color: 'from-rose-500 to-pink-600',
    tag: 'National Education Policy'
  }
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 mb-3">
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            Key Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Designed for Multilingual Classrooms & Primary Learners
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Addressing India's foundational learning challenge with cutting-edge Generative AI tailored specifically for vernacular and resource-constrained environments.
          </p>
        </div>

        {/* Features 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="group p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${feat.color} text-white shadow-md shadow-orange-500/15 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
                    {feat.title}
                  </h3>
                  <span className="text-xs text-amber-800 font-semibold block mb-3">
                    {feat.vernacular}
                  </span>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">Module 0{idx + 1}</span>
                  <span className="text-amber-600 font-semibold group-hover:translate-x-1 transition-transform">
                    Explore →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
