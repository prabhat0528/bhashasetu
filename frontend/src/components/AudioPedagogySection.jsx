import React, { useState } from 'react';
import { Mic, Volume2, Headphones, Sparkles, Radio, CheckCircle, Play, Pause } from 'lucide-react';

export default function AudioPedagogySection() {
  const [activeVoiceSample, setActiveVoiceSample] = useState(false);

  const toggleSampleVoice = () => {
    setActiveVoiceSample(!activeVoiceSample);
    if (!activeVoiceSample && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("नमस्ते बच्चों! आज हम सुनेंगे कि कैसे सूरज की धूप से पानी भाप बनकर आसमान में उड़ता है।");
      u.rate = 0.85;
      u.onend = () => setActiveVoiceSample(false);
      window.speechSynthesis.speak(u);
    } else if (activeVoiceSample && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <section id="audio-pedagogy" className="py-20 bg-gradient-to-b from-white via-amber-50/30 to-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Explanatory Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 mb-4">
              <Headphones className="w-3.5 h-3.5 text-amber-700" />
              Foundational Literacy & Numeracy (FLN)
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Why Vernacular Audio & Speech is Critical for Foundational Learners
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              In early grades (Grades 1 to 5), children understand spoken mother tongue <strong className="text-slate-800">years before</strong> they attain reading fluency in standard scripts. BhashaSetu AI bridges this gap through real-time Speech-to-Speech vernacular adaptation.
            </p>

            <div className="mt-8 space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-orange-100 text-orange-700 shrink-0 mt-0.5">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Voice Input for Teachers in Resource-Constrained Classrooms
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Teachers can simply speak their lesson explanation in their natural regional dialect. Our Indic speech pipeline transcribes and structures the lesson even under classroom background noise.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 shrink-0 mt-0.5">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Expressive Indic Text-to-Speech (TTS)
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Converts adapted stories into warm, grandma-style or conversational elder-sibling voices with natural prosody and colloquial warmth, keeping young children glued.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Community Learning Centers & Low-Bandwidth Operation
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Lightweight audio packets can be cached locally on a low-cost Android tablet or community center loudspeaker without requiring constant high-speed fiber internet.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Audio Visualizer Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-mono text-slate-300">Indic Audio Synthesizer</span>
                </div>
                <span className="text-[11px] font-bold text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded-md border border-amber-800">
                  Simulated Indic Voice
                </span>
              </div>

              <div className="text-center py-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 mx-auto flex items-center justify-center text-white shadow-xl shadow-orange-500/30 mb-4 cursor-pointer hover:scale-105 transition-transform"
                  onClick={toggleSampleVoice}
                >
                  {activeVoiceSample ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-1" />}
                </div>

                <h4 className="text-base font-bold text-white mb-1">
                  "Dadi Amma Story Narration" (Hindi)
                </h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto mb-4">
                  "नमस्ते बच्चों! आज हम सुनेंगे कि कैसे सूरज की धूप से पानी भाप बनकर उड़ता है..."
                </p>

                {/* Animated Spectrum Wave */}
                <div className="h-12 flex items-center justify-center gap-1.5 px-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                  {[40, 70, 30, 90, 60, 85, 45, 95, 35, 80, 50, 65, 30, 75, 40].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: activeVoiceSample ? `${h}%` : '20%' }}
                      className={`w-1.5 rounded-full transition-all duration-200 ${
                        activeVoiceSample ? 'bg-gradient-to-t from-amber-500 to-orange-400' : 'bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Model: Indic-TTS (Bhashini API)</span>
                <button
                  onClick={toggleSampleVoice}
                  className="text-amber-400 font-bold hover:text-amber-300 cursor-pointer"
                >
                  {activeVoiceSample ? 'Stop Voice' : 'Test Voice Synthesis →'}
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
