import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, Volume2, VolumeX, CheckCircle2, XCircle, RotateCcw, 
  FileText, Download, Award, ChevronRight, ChevronLeft, Mic, Play, Pause,
  Languages, GraduationCap, Check, HelpCircle
} from 'lucide-react';
import { INTERACTIVE_STORIES, SAMPLE_QUIZZES, TEACHER_LESSON_PLANS, SUPPORTED_LANGUAGES } from '../data/mockData';

export default function InteractiveDemo({ currentLang, onSelectLang }) {
  const [activeTab, setActiveTab] = useState('story'); // 'story', 'quiz', 'planner'
  
  // Story Demo State
  const [storyChapterIndex, setStoryChapterIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState('1.0x');

  // Quiz Demo State
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);

  // Lesson Planner Demo State
  const [plannerTopic, setPlannerTopic] = useState('How Sound Travels (ध्वनि का संचरण)');
  const [plannerGrade, setPlannerGrade] = useState('Grade 5');
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [copiedPlan, setCopiedPlan] = useState(false);

  const activeStory = INTERACTIVE_STORIES[0];
  const activeChapter = activeStory.chapters[storyChapterIndex];
  const activeQuiz = SAMPLE_QUIZZES[currentQuizIdx];
  const activeLessonPlan = TEACHER_LESSON_PLANS[0];

  // Simulated Web Speech TTS synthesis
  const handleToggleAudio = () => {
    if (!isPlayingAudio) {
      setIsPlayingAudio(true);
      // If browser supports SpeechSynthesis, speak the regional text
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const textToSpeak = currentLang === 'hi' ? activeChapter.textHi :
                            currentLang === 'ta' ? activeChapter.textTa :
                            currentLang === 'te' ? activeChapter.textTe : activeChapter.textEn;
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = audioSpeed === '0.75x' ? 0.75 : 1.0;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
      } else {
        // Fallback simulation timer
        setTimeout(() => setIsPlayingAudio(false), 5000);
      }
    } else {
      setIsPlayingAudio(false);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };

  const handleSelectQuizOption = (idx) => {
    if (quizSubmitted) return;
    setSelectedOptionIdx(idx);
    setQuizSubmitted(true);
    if (activeQuiz.options[idx].correct) {
      setScore(prev => prev + 10);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOptionIdx(null);
    setQuizSubmitted(false);
    setCurrentQuizIdx((prev) => (prev + 1) % SAMPLE_QUIZZES.length);
  };

  const handleCopyLesson = () => {
    navigator.clipboard.writeText(JSON.stringify(activeLessonPlan, null, 2));
    setCopiedPlan(true);
    setTimeout(() => setCopiedPlan(false), 2500);
  };

  return (
    <section id="interactive-demo" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold border border-orange-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            Hands-On Prototype Sandbox
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Experience the Core BhashaSetu Modules
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Test the live features described in the capstone paper: AI Storytelling with Vernacular Audio, Automated Indic Quizzes, and the Teacher Toolkit.
          </p>

          {/* Tab Switcher */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-slate-200/80 border border-slate-300">
            <button
              onClick={() => setActiveTab('story')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'story'
                  ? 'bg-white text-slate-900 shadow-md shadow-slate-300/50'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-500" />
              1. AI Story & Audio Adapter
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-white text-slate-900 shadow-md shadow-slate-300/50'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Award className="w-4 h-4 text-orange-500" />
              2. AI Vernacular Quiz
            </button>
            <button
              onClick={() => setActiveTab('planner')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'planner'
                  ? 'bg-white text-slate-900 shadow-md shadow-slate-300/50'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-4 h-4 text-indigo-600" />
              3. Teacher Toolkit & Planner
            </button>
          </div>
        </div>

        {/* ----------------- TAB 1: AI STORYTELLING & AUDIO ----------------- */}
        {activeTab === 'story' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-5xl mx-auto">
            
            {/* Story Toolbar */}
            <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                  {activeStory.subject} • {activeStory.grade}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  {activeStory.title}
                  <span className="text-xs text-slate-400 font-normal hidden sm:inline">
                    ({activeStory.titleEn})
                  </span>
                </h3>
              </div>

              {/* Audio Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleToggleAudio}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md ${
                    isPlayingAudio
                      ? 'bg-amber-500 text-slate-950 animate-pulse'
                      : 'bg-white text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4" /> Speaking Audio...
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-amber-600" /> Play Vernacular Voice
                    </>
                  )}
                </button>

                <select
                  value={audioSpeed}
                  onChange={(e) => setAudioSpeed(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-xl px-2.5 py-1.5"
                >
                  <option value="0.75x">0.75x (Primary)</option>
                  <option value="1.0x">1.0x (Normal)</option>
                </select>
              </div>
            </div>

            {/* Story Visual & Text Content */}
            <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left: Illustrated Visual Canvas Simulation */}
              <div className="md:col-span-5 bg-gradient-to-tr from-amber-100 via-orange-50 to-indigo-50 border border-amber-200 rounded-2xl p-6 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[280px]">
                <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center text-4xl mb-4 ring-4 ring-amber-200">
                  {storyChapterIndex === 0 ? '💧' : storyChapterIndex === 1 ? '☁️' : '🌧️'}
                </div>
                <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                  AI Scene Generation
                </div>
                <p className="text-xs text-slate-500 italic max-w-xs px-2">
                  "{activeChapter.imagePrompt}"
                </p>

                {/* Animated Waveform when playing audio */}
                {isPlayingAudio && (
                  <div className="mt-4 flex items-center justify-center gap-1">
                    <span className="w-1.5 h-6 bg-amber-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-10 bg-orange-500 rounded-full animate-bounce [animation-delay:0.15s]"></span>
                    <span className="w-1.5 h-4 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                    <span className="w-1.5 h-8 bg-amber-600 rounded-full animate-bounce [animation-delay:0.45s]"></span>
                    <span className="w-1.5 h-5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  </div>
                )}

                <div className="mt-4 inline-block px-3 py-1 rounded-full text-xs font-bold bg-white text-indigo-900 border border-indigo-200 shadow-2xs">
                  Concept: {activeChapter.conceptTag}
                </div>
              </div>

              {/* Right: Bilingual Narrative Text */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Chapter {storyChapterIndex + 1} of {activeStory.chapters.length}
                    </span>
                    <div className="flex gap-1.5">
                      {SUPPORTED_LANGUAGES.slice(0, 4).map((l) => (
                        <button
                          key={l.code}
                          onClick={() => onSelectLang(l.code)}
                          className={`text-xs px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                            currentLang === l.code
                              ? 'bg-amber-600 text-white font-bold'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {l.native}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Main Regional Language Text */}
                  <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 mb-4 shadow-2xs">
                    <p className="text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
                      {currentLang === 'hi' && activeChapter.textHi}
                      {currentLang === 'ta' && activeChapter.textTa}
                      {currentLang === 'te' && activeChapter.textTe}
                      {currentLang !== 'hi' && currentLang !== 'ta' && currentLang !== 'te' && activeChapter.textHi}
                    </p>
                  </div>

                  {/* English Gloss for Reference */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      English Curriculum Reference:
                    </span>
                    <p className="text-sm text-slate-600 italic">
                      "{activeChapter.textEn}"
                    </p>
                  </div>
                </div>

                {/* Chapter Pagination */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => setStoryChapterIndex(prev => Math.max(0, prev - 1))}
                    disabled={storyChapterIndex === 0}
                    className="flex items-center gap-1 text-xs font-bold text-slate-600 disabled:opacity-30 hover:text-slate-900 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Scene
                  </button>

                  <div className="flex gap-1.5">
                    {activeStory.chapters.map((_, i) => (
                      <span
                        key={i}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          storyChapterIndex === i ? 'bg-amber-500 w-6' : 'bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setStoryChapterIndex(prev => Math.min(activeStory.chapters.length - 1, prev + 1))}
                    disabled={storyChapterIndex === activeStory.chapters.length - 1}
                    className="flex items-center gap-1 text-xs font-bold text-amber-600 disabled:opacity-30 hover:text-amber-700 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Next Scene <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ----------------- TAB 2: AI QUIZ & INSTANT ASSESSMENT ----------------- */}
        {activeTab === 'quiz' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-4xl mx-auto p-6 sm:p-10">
            
            {/* Gamification Bar */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-orange-100 text-orange-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Formative Mother-Tongue Assessment
                  </h3>
                  <p className="text-xs text-slate-500">
                    Topic: {activeQuiz.topic} • Question {currentQuizIdx + 1} of {SAMPLE_QUIZZES.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Score</span>
                  <span className="text-lg font-black text-amber-600">{score} pts</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Streak</span>
                  <span className="text-lg font-black text-emerald-600">🔥 {streak}</span>
                </div>
              </div>
            </div>

            {/* Question Text */}
            <div className="mb-6">
              <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 leading-relaxed">
                {currentLang === 'hi' && activeQuiz.questionHi}
                {currentLang === 'ta' && activeQuiz.questionTa}
                {currentLang === 'te' && activeQuiz.questionTe}
                {currentLang !== 'hi' && currentLang !== 'ta' && currentLang !== 'te' && activeQuiz.questionHi}
              </h4>
              <p className="text-xs text-slate-400 italic">
                English: "{activeQuiz.questionEn}"
              </p>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {activeQuiz.options.map((opt, idx) => {
                const isSelected = selectedOptionIdx === idx;
                let optStyle = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
                
                if (quizSubmitted) {
                  if (opt.correct) {
                    optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-200';
                  } else if (isSelected && !opt.correct) {
                    optStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-bold ring-2 ring-rose-200';
                  } else {
                    optStyle = 'opacity-40 border-slate-200 bg-slate-50';
                  }
                }

                const optText = currentLang === 'hi' ? opt.textHi :
                                currentLang === 'ta' ? opt.textTa :
                                currentLang === 'te' ? opt.textTe : opt.textEn;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectQuizOption(idx)}
                    disabled={quizSubmitted}
                    className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${optStyle}`}
                  >
                    <span className="text-sm">{optText}</span>
                    {quizSubmitted && opt.correct && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {quizSubmitted && isSelected && !opt.correct && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Box (Shown after submission) */}
            {quizSubmitted && (
              <div className={`p-4 rounded-2xl border mb-6 animate-in fade-in duration-300 ${
                activeQuiz.options[selectedOptionIdx]?.correct
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900'
                  : 'bg-amber-50/80 border-amber-300 text-amber-900'
              }`}>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {activeQuiz.options[selectedOptionIdx]?.correct ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <HelpCircle className="w-5 h-5 text-amber-600" />
                    )}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold">
                      {activeQuiz.options[selectedOptionIdx]?.correct ? 'उम्दा जवाब! (Great job!)' : 'कोई बात नहीं, दोबारा समझते हैं:'}
                    </h5>
                    <p className="text-xs mt-1 leading-relaxed">
                      {activeQuiz.explanationHi}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 italic">
                      {activeQuiz.explanationEn}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-400">
                {quizSubmitted ? 'Click below for the next concept question' : 'Select an answer above to test your grasp'}
              </span>

              {quizSubmitted ? (
                <button
                  onClick={handleNextQuiz}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Next Concept Question <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => handleSelectQuizOption(0)}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Skip Question
                </button>
              )}
            </div>

          </div>
        )}

        {/* ----------------- TAB 3: TEACHER TOOLKIT & LESSON PLANNER ----------------- */}
        {activeTab === 'planner' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-5xl mx-auto">
            
            {/* Planner Header */}
            <div className="bg-slate-900 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    AI Lesson Planner & Bilingual Teacher Toolkit
                  </h3>
                  <p className="text-xs text-slate-400">
                    Saves rural & primary teachers 60+ minutes per day with structured bilingual lesson plans
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLesson}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                >
                  {copiedPlan ? <Check className="w-4 h-4 text-emerald-400" /> : <FileText className="w-4 h-4" />}
                  {copiedPlan ? 'Copied to Clipboard!' : 'Copy Plan JSON'}
                </button>
              </div>
            </div>

            {/* Planner Inputs Bar */}
            <div className="bg-slate-100/80 px-6 py-4 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Curriculum Topic
                </label>
                <input
                  type="text"
                  value={plannerTopic}
                  onChange={(e) => setPlannerTopic(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Target Grade Level
                </label>
                <select
                  value={plannerGrade}
                  onChange={(e) => setPlannerGrade(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800"
                >
                  <option>Grade 3 (Foundational)</option>
                  <option>Grade 4 (Primary)</option>
                  <option>Grade 5 (Intermediate)</option>
                  <option>Grade 6 (Middle School)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Language Pair
                </label>
                <select className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800">
                  <option>English + Hindi (द्विभाषी)</option>
                  <option>English + Tamil (இருமொழி)</option>
                  <option>English + Telugu (ద్విభాష)</option>
                  <option>English + Marathi (द्विभाषिक)</option>
                </select>
              </div>
            </div>

            {/* Generated Plan Body */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Plan Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200">
                <div>
                  <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">
                    Structured 40-Minute Lesson Plan
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    {activeLessonPlan.topic}
                  </h4>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-900">
                    ⏱️ {activeLessonPlan.duration}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-900">
                    🌐 {activeLessonPlan.languagePair}
                  </span>
                </div>
              </div>

              {/* Learning Objectives */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Target Learning Outcomes (Bloom's Taxonomy)
                </h5>
                <div className="space-y-1.5">
                  {activeLessonPlan.objectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Lesson Modules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeLessonPlan.sections.map((sec, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-amber-300 transition-all shadow-2xs">
                    <span className="text-xs font-bold text-amber-700 block mb-1">
                      {sec.title}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Note */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
                <span>💡 <strong>Offline Classroom Tip:</strong> Teachers can print bilingual worksheets or dictate the 5-minute hook even with zero internet.</span>
                <button
                  onClick={() => alert("Simulated: Printable Bilingual Worksheet PDF downloaded!")}
                  className="px-3 py-1.5 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer flex items-center gap-1 shrink-0 ml-3"
                >
                  <Download className="w-3.5 h-3.5" /> Print Worksheet PDF
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
