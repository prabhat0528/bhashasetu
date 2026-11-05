import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight, 
  Sparkles, Languages, ArrowLeft, Lightbulb, CheckCircle2, Bookmark 
} from 'lucide-react';
import { INTERACTIVE_STORIES, SUPPORTED_LANGUAGES } from '../data/mockData';

export default function StoryStudioPage({ currentLang, onSelectLang }) {
  const [selectedStoryId, setSelectedStoryId] = useState('story-water-cycle');
  const [storyChapterIndex, setStoryChapterIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState('1.0x');
  const [voiceActor, setVoiceActor] = useState('Dadi Amma (Grandmother)');

  const activeStory = INTERACTIVE_STORIES.find(s => s.id === selectedStoryId) || INTERACTIVE_STORIES[0];
  const activeChapter = activeStory.chapters[storyChapterIndex];
  const currentLangMeta = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const handleToggleAudio = () => {
    if (!isPlayingAudio) {
      setIsPlayingAudio(true);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const textToSpeak = currentLang === 'hi' ? activeChapter.textHi :
                            currentLang === 'ta' ? activeChapter.textTa :
                            currentLang === 'te' ? activeChapter.textTe : activeChapter.textEn;
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = audioSpeed === '0.75x' ? 0.75 : audioSpeed === '1.25x' ? 1.25 : 1.0;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => setIsPlayingAudio(false), 5000);
      }
    } else {
      setIsPlayingAudio(false);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-amber-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-amber-700 font-bold">AI Storytelling Studio</span>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 hidden sm:inline">Story Language:</span>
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

        {/* Page Title Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 mb-2">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            Module 01: Vernacular Pedagogy Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            AI Storytelling & Vernacular Adapter Studio
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Academic concepts transformed into captivating serialized stories in the learner's mother tongue. Complete with synchronized Indic voice narration and cultural metaphors.
          </p>
        </div>

        {/* Main Story Studio Workspace */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {/* Top Story Bar */}
          <div className="bg-slate-900 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {activeStory.subject}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {activeStory.grade}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">
                {activeStory.title}
                <span className="text-xs text-slate-400 font-normal ml-2 hidden sm:inline">
                  ({activeStory.titleEn})
                </span>
              </h2>
            </div>

            {/* Audio Synthesis Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-slate-300">
                <span>Narrator:</span>
                <select 
                  value={voiceActor}
                  onChange={(e) => setVoiceActor(e.target.value)}
                  className="bg-transparent text-amber-300 font-semibold focus:outline-none"
                >
                  <option className="bg-slate-900">Dadi Amma (Grandmother)</option>
                  <option className="bg-slate-900">Guruji (Village Teacher)</option>
                  <option className="bg-slate-900">Bhaiya (Elder Sibling)</option>
                </select>
              </div>

              <select
                value={audioSpeed}
                onChange={(e) => setAudioSpeed(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-xl px-2.5 py-2 font-semibold"
              >
                <option value="0.75x">0.75x Speed</option>
                <option value="1.0x">1.0x Speed</option>
                <option value="1.25x">1.25x Speed</option>
              </select>

              <button
                onClick={handleToggleAudio}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md ${
                  isPlayingAudio
                    ? 'bg-amber-500 text-slate-950 animate-pulse'
                    : 'bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="w-4 h-4" /> Stop Audio
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-amber-600" /> Play Spoken Story
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Scene Reader */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Illustrated Canvas */}
            <div className="lg:col-span-5 bg-gradient-to-tr from-amber-100 via-orange-50 to-indigo-50 border border-amber-200 rounded-3xl p-8 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[340px]">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center text-5xl mb-4 ring-4 ring-amber-200">
                {storyChapterIndex === 0 ? '💧' : storyChapterIndex === 1 ? '☁️' : '🌧️'}
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Visual Scene Generator Prompt
              </span>
              <p className="text-xs text-slate-600 italic max-w-xs px-2 leading-relaxed">
                "{activeChapter.imagePrompt}"
              </p>

              {/* Animated Waveform when playing audio */}
              {isPlayingAudio && (
                <div className="mt-5 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-6 bg-amber-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-12 bg-orange-500 rounded-full animate-bounce [animation-delay:0.15s]"></span>
                  <span className="w-1.5 h-5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                  <span className="w-1.5 h-10 bg-amber-600 rounded-full animate-bounce [animation-delay:0.45s]"></span>
                  <span className="w-1.5 h-7 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                </div>
              )}

              <div className="mt-5 inline-block px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-indigo-900 border border-indigo-200 shadow-2xs">
                Pedagogical Target: {activeChapter.conceptTag}
              </div>
            </div>

            {/* Bilingual Narrative & Story Text */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Chapter Scene {storyChapterIndex + 1} of {activeStory.chapters.length}
                  </span>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    Mode: {currentLangMeta.native} ({currentLangMeta.name})
                  </span>
                </div>

                {/* Primary Regional Narrative Box */}
                <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 mb-5 shadow-2xs">
                  <p className="text-xl sm:text-2xl font-medium text-slate-900 leading-relaxed">
                    {currentLang === 'hi' && activeChapter.textHi}
                    {currentLang === 'ta' && activeChapter.textTa}
                    {currentLang === 'te' && activeChapter.textTe}
                    {currentLang !== 'hi' && currentLang !== 'ta' && currentLang !== 'te' && activeChapter.textHi}
                  </p>
                </div>

                {/* English Curriculum Gloss */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    English Standard Reference:
                  </span>
                  <p className="text-sm text-slate-600 italic">
                    "{activeChapter.textEn}"
                  </p>
                </div>

                {/* Cultural Analogy Note */}
                <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <p>
                    <strong>Pedagogy Insight:</strong> Instead of dry thermodynamic formulas, children learn the water cycle through Chinku’s playful adventure from the village pond into the clouds and back to the farmer's fields.
                  </p>
                </div>
              </div>

              {/* Chapter Navigation Buttons */}
              <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => setStoryChapterIndex(prev => Math.max(0, prev - 1))}
                  disabled={storyChapterIndex === 0}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous Scene
                </button>

                <div className="flex gap-2">
                  {activeStory.chapters.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setStoryChapterIndex(i)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        storyChapterIndex === i ? 'bg-amber-500 w-8' : 'bg-slate-300 w-2.5'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setStoryChapterIndex(prev => Math.min(activeStory.chapters.length - 1, prev + 1))}
                  disabled={storyChapterIndex === activeStory.chapters.length - 1}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Scene <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
