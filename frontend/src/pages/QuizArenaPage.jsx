import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, CheckCircle2, XCircle, RotateCcw, ArrowLeft, 
  ChevronRight, Sparkles, HelpCircle, Trophy, Flame, Zap, Check 
} from 'lucide-react';
import { SAMPLE_QUIZZES, SUPPORTED_LANGUAGES } from '../data/mockData';

export default function QuizArenaPage({ currentLang, onSelectLang }) {
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const activeQuiz = SAMPLE_QUIZZES[currentQuizIdx];
  const currentLangMeta = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const handleSelectOption = (idx) => {
    if (quizSubmitted) return;
    setSelectedOptionIdx(idx);
    setQuizSubmitted(true);
    setAnsweredCount(prev => prev + 1);

    if (activeQuiz.options[idx].correct) {
      setScore(prev => prev + 25);
      setStreak(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIdx(null);
    setQuizSubmitted(false);
    setCurrentQuizIdx((prev) => (prev + 1) % SAMPLE_QUIZZES.length);
  };

  const handleResetQuiz = () => {
    setSelectedOptionIdx(null);
    setQuizSubmitted(false);
    setCurrentQuizIdx(0);
    setScore(0);
    setStreak(0);
    setAnsweredCount(0);
    setCorrectCount(0);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-amber-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-amber-700 font-bold">AI Quiz Arena</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 hidden sm:inline">Quiz Language:</span>
            <div className="flex gap-1">
              {SUPPORTED_LANGUAGES.slice(0, 4).map((l) => (
                <button
                  key={l.code}
                  onClick={() => onSelectLang(l.code)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentLang === l.code
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {l.native}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Page Title */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold border border-orange-200 mb-2">
            <Award className="w-3.5 h-3.5 text-orange-700" />
            Module 02: Formative Assessment Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            AI Vernacular Quiz & Assessment Arena
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Instant concept validation in your mother tongue. BhashaSetu tests deep conceptual intuition rather than rote English memorization.
          </p>
        </div>

        {/* Score & Streak Header Card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Total Score
            </span>
            <div className="text-2xl font-black text-amber-600 flex items-center justify-center gap-1">
              <Trophy className="w-5 h-5 text-amber-500" />
              {score}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Answer Streak
            </span>
            <div className="text-2xl font-black text-orange-600 flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              {streak}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Questions Tried
            </span>
            <div className="text-2xl font-black text-slate-800">
              {answeredCount}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Accuracy
            </span>
            <div className="text-2xl font-black text-emerald-600">
              {answeredCount > 0 ? `${Math.round((correctCount / answeredCount) * 100)}%` : '100%'}
            </div>
          </div>
        </div>

        {/* Quiz Question Box */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 mb-8">
          
          <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                Topic: {activeQuiz.topic}
              </span>
              <span className="text-xs text-slate-400">
                Question {currentQuizIdx + 1} of {SAMPLE_QUIZZES.length}
              </span>
            </div>

            <button
              onClick={handleResetQuiz}
              className="text-xs font-semibold text-slate-400 hover:text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Score
            </button>
          </div>

          {/* Regional Question Display */}
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed mb-3">
              {currentLang === 'hi' && activeQuiz.questionHi}
              {currentLang === 'ta' && activeQuiz.questionTa}
              {currentLang === 'te' && activeQuiz.questionTe}
              {currentLang !== 'hi' && currentLang !== 'ta' && currentLang !== 'te' && activeQuiz.questionHi}
            </h3>
            <p className="text-xs text-slate-400 italic">
              Curriculum Standard (English): "{activeQuiz.questionEn}"
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {activeQuiz.options.map((opt, idx) => {
              const isSelected = selectedOptionIdx === idx;
              let optStyle = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';

              if (quizSubmitted) {
                if (opt.correct) {
                  optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-300 shadow-sm';
                } else if (isSelected && !opt.correct) {
                  optStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-bold ring-2 ring-rose-300';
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
                  onClick={() => handleSelectOption(idx)}
                  disabled={quizSubmitted}
                  className={`p-5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${optStyle}`}
                >
                  <span className="text-sm sm:text-base">{optText}</span>
                  {quizSubmitted && opt.correct && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                  )}
                  {quizSubmitted && isSelected && !opt.correct && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Vernacular Feedback Box */}
          {quizSubmitted && (
            <div className={`p-5 rounded-2xl border mb-6 animate-in fade-in duration-300 ${
              activeQuiz.options[selectedOptionIdx]?.correct
                ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                : 'bg-amber-50/90 border-amber-300 text-amber-950'
            }`}>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {activeQuiz.options[selectedOptionIdx]?.correct ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <HelpCircle className="w-6 h-6 text-amber-600" />
                  )}
                </div>
                <div>
                  <h4 className="text-base font-bold">
                    {activeQuiz.options[selectedOptionIdx]?.correct ? 'शाबाश! बिल्कुल सही जवाब (Excellent!)' : 'कोई बात नहीं! इसे आसान भाषा में समझें:'}
                  </h4>
                  <p className="text-sm mt-1.5 leading-relaxed font-medium">
                    {activeQuiz.explanationHi}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 italic">
                    "{activeQuiz.explanationEn}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center justify-between pt-5 border-t border-slate-100">
            <span className="text-xs text-slate-400">
              {quizSubmitted ? 'Ready for next question!' : 'Select an answer to receive instant mother-tongue feedback'}
            </span>

            {quizSubmitted && (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                Next Concept Question <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
