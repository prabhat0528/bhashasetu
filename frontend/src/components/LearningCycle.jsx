import React, { useState } from 'react';
import { Mic, Brain, Sparkles, BookOpen, CheckCircle2, LineChart, ArrowRight, Check } from 'lucide-react';
import { LEARNING_CYCLE_STEPS } from '../data/mockData';

const ICONS = {
  Mic,
  Brain,
  Sparkles,
  BookOpen,
  CheckCircle2,
  LineChart
};

export default function LearningCycle() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = LEARNING_CYCLE_STEPS[activeStepIndex];
  const StepIcon = ICONS[activeStep.icon] || Sparkles;

  return (
    <section id="learning-cycle" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Full Pedagogical Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The Complete 6-Step Learning Cycle
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            From teacher input to continuous student mastery: how BhashaSetu AI coordinates AI understanding, culturally grounded adaptation, and interactive feedback.
          </p>
        </div>

        {/* 6 Steps Carousel / Interactive Flow */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {LEARNING_CYCLE_STEPS.map((step, idx) => {
            const IconComponent = ICONS[step.icon] || Sparkles;
            const isActive = activeStepIndex === idx;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-amber-500 to-orange-600 text-white border-orange-500 shadow-lg shadow-orange-500/25 scale-[1.03] z-10'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {step.step}
                  </span>
                  <div className={`p-2 rounded-xl ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600 shadow-2xs'
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>
                <h3 className={`text-sm font-bold tracking-tight mb-1 ${isActive ? 'text-white' : 'text-slate-900'}`}>
                  {step.title}
                </h3>
                <p className={`text-[11px] truncate ${isActive ? 'text-amber-100' : 'text-slate-500'}`}>
                  {step.badge}
                </p>

                {isActive && (
                  <div className="hidden lg:block absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-600 rotate-45 transform" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Step Deep Dive Card */}
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800 relative overflow-hidden">
          
          {/* Subtle background graphic */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
                  Step {activeStep.step} of 06 • {activeStep.badge}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {activeStep.vernacularTitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                {activeStep.title}
              </h3>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {activeStep.desc}
              </p>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Capstone Tech & Model Pipeline:
                </span>
                <p className="font-mono text-sm text-amber-300">
                  {activeStep.tech}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 rounded-2xl p-6 border border-white/15 backdrop-blur-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
                <StepIcon className="w-4 h-4" />
                What Happens in this Stage:
              </h4>

              <ul className="space-y-3 text-xs text-slate-200">
                {activeStepIndex === 0 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Supports teacher speech input in noisy rural classrooms using Bhashini noise-filtering.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Accepts raw textbook photos (OCR), PDF chapters, or typed syllabus queries.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Auto-detects regional classroom dialect and teacher’s primary language.</span>
                    </li>
                  </>
                )}
                {activeStepIndex === 1 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Extracts core scientific and mathematical concepts without jargon.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Identifies prerequisite knowledge required for primary students.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>LangChain decomposes lesson into structured JSON pedagogical schemas.</span>
                    </li>
                  </>
                )}
                {activeStepIndex === 2 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Grounds lessons in indigenous everyday metaphors (village wells, cricket, monsoons, rotis).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Calibrates vocabulary for Grades 1–8 based on NCERT / State board primers.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Maintains bilingual anchor glossaries so children still learn key English exam terms.</span>
                    </li>
                  </>
                )}
                {activeStepIndex === 3 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Generates interactive episodic narratives with memorable characters.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Synthesizes emotional regional voiceover using Indic Text-to-Speech engines.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Includes visual prompts for classroom blackboard sketches and illustrations.</span>
                    </li>
                  </>
                )}
                {activeStepIndex === 4 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Instant formative evaluation in the learner’s mother tongue.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Empathetic, encouraging audio explanations when a child chooses the wrong option.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Zero stress, gamified star and badge rewards for foundational learners.</span>
                    </li>
                  </>
                )}
                {activeStepIndex === 5 && (
                  <>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Aggregates class-level misconceptions for the teacher’s morning dashboard.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Highlights which children need extra regional language reinforcement.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Feeds directly into next week’s AI Lesson Planner for customized remedial plans.</span>
                    </li>
                  </>
                )}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-[11px] text-slate-400">Navigate steps:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : LEARNING_CYCLE_STEPS.length - 1))}
                    className="px-2.5 py-1 text-xs bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={() => setActiveStepIndex((prev) => (prev < LEARNING_CYCLE_STEPS.length - 1 ? prev + 1 : 0))}
                    className="px-2.5 py-1 text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
