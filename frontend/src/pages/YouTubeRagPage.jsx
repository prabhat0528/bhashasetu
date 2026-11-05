import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Search, Sparkles, Clock, Volume2, 
  FileText, Globe, Check, Send, AlertCircle, 
  Copy, Play, CornerDownRight, MessageSquare, ChevronDown
} from 'lucide-react';
import YoutubeIcon from '../components/YoutubeIcon';
import { SUPPORTED_LANGUAGES, YOUTUBE_RAG_SAMPLES } from '../data/mockData';

const BACKEND_URL = window.location.port === '5173' ? '' : 'http://localhost:5000';

export default function YouTubeRagPage({ currentLang, onSelectLang }) {
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [targetLang, setTargetLang] = useState(currentLang || 'hi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [backendStatusText, setBackendStatusText] = useState('Connecting to backend...');
  const [errorMessage, setErrorMessage] = useState(null);

  // Indexed Video & Transcript Data
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [activeTitle, setActiveTitle] = useState('');
  const [activeAuthor, setActiveAuthor] = useState('');
  const [activeChunks, setActiveChunks] = useState([]);
  const [activeTimestamp, setActiveTimestamp] = useState('00:00');
  const [videoSummary, setVideoSummary] = useState('');
  const [transcriptSearch, setTranscriptSearch] = useState('');
  const [copiedTranscript, setCopiedTranscript] = useState(false);

  // RAG Q&A Chat State
  const [chatHistory, setChatHistory] = useState([]);
  const [queryInput, setQueryInput] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);

  const chatContainerRef = useRef(null);

  const selectedLangMeta = SUPPORTED_LANGUAGES.find(l => l.code === targetLang) || SUPPORTED_LANGUAGES[0];

  // 1. Health check backend on mount
  useEffect(() => {
    fetch(`${BACKEND_URL}/health`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'healthy') {
          setBackendOnline(true);
          setBackendStatusText(`Flask + Gemini Flash RAG Live`);
        }
      })
      .catch(() => {
        fetch('http://localhost:5000/health')
          .then(res => res.json())
          .then(data => {
            if (data.status === 'healthy') {
              setBackendOnline(true);
              setBackendStatusText('Flask RAG Live on Port 5000');
            }
          })
          .catch(() => {
            setBackendOnline(false);
            setBackendStatusText('Backend Offline');
          });
      });
  }, []);

  // Scroll chat container internally to bottom on new messages without shifting or scrolling the page window
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chatHistory, isAnswering]);

  // Quick preset loader
  const handleSelectPreset = (url) => {
    setVideoUrlInput(url);
    setErrorMessage(null);
  };

  // 2. Submit URL -> Extract transcript and initialize RAG
  const handleProcessVideo = async (e) => {
    if (e) e.preventDefault();
    const url = videoUrlInput.trim();
    if (!url) return;

    setIsProcessing(true);
    setErrorMessage(null);
    onSelectLang(targetLang);

    try {
      let response = null;
      try {
        response = await fetch(`${BACKEND_URL}/api/youtube/process`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: url,
            target_language: targetLang
          })
        });
      } catch (proxyErr) {
        response = await fetch('http://localhost:5000/api/youtube/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: url,
            target_language: targetLang
          })
        });
      }

      let data = null;
      if (response && response.ok) {
        data = await response.json();
      }

      if (data && data.success) {
        setActiveVideoId(data.video_id);
        setActiveTitle(data.title || 'YouTube Video');
        setActiveAuthor(data.author || 'Video Educator');
        setActiveChunks(data.chunks || []);
        setActiveTimestamp(data.chunks?.[0]?.timestamp || '00:00');
        setVideoSummary(data.summary || '');

        // Initialize RAG chat with verified transcript welcome message
        setChatHistory([
          {
            sender: 'bot',
            text: data.summary 
              ? `${data.summary}\n\nइस वीडियो के ट्रांसक्रिप्ट के आधार पर आप कोई भी सवाल पूछ सकते हैं। मैं सटीक उत्तर और टाइमस्टैम्प के साथ जवाब दूँगा।`
              : `इस वीडियो का ट्रांसक्रिप्ट सफलता पूर्वक लोड हो चुका है (${data.chunks?.length || 0} सेगमेंट्स)। आप ${selectedLangMeta.native} में इस वीडियो से संबंधित कोई भी सवाल पूछ सकते हैं।`,
            timestamp: data.chunks?.[0]?.timestamp || '00:00',
            citations: []
          }
        ]);
      } else {
        setErrorMessage(data?.error || "Unable to extract video transcript. Please verify the URL and try again.");
      }
    } catch (err) {
      console.error("Error processing video:", err);
      setErrorMessage("Network error connecting to Flask backend. Please make sure the backend is running.");
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. User submits a query to RAG
  const handleAskRAG = async (queryText) => {
    const query = (queryText || queryInput).trim();
    if (!query || isAnswering || !activeVideoId) return;

    const userMessage = { sender: 'user', text: query };
    setChatHistory(prev => [...prev, userMessage]);
    setQueryInput('');
    setIsAnswering(true);

    try {
      let response = null;
      try {
        response = await fetch(`${BACKEND_URL}/api/youtube/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            video_id: activeVideoId,
            question: query,
            target_language: targetLang,
            chunks: activeChunks
          })
        });
      } catch (err) {
        response = await fetch('http://localhost:5000/api/youtube/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            video_id: activeVideoId,
            question: query,
            target_language: targetLang,
            chunks: activeChunks
          })
        });
      }

      let data = null;
      if (response && response.ok) {
        data = await response.json();
      }

      if (data && data.success) {
        setChatHistory(prev => [
          ...prev,
          {
            sender: 'bot',
            text: data.answer,
            timestamp: data.timestamp || '',
            quote: data.quote || '',
            citations: data.citations || []
          }
        ]);
        if (data.timestamp) {
          setActiveTimestamp(data.timestamp);
        }
      } else {
        setChatHistory(prev => [
          ...prev,
          {
            sender: 'bot',
            text: `माफ़ कीजिए, इस सवाल के लिए वीडियो ट्रांसक्रिप्ट में सटीक जानकारी नहीं मिल पाई। कृपया सवाल को दूसरे शब्दों में पूछें।`
          }
        ]);
      }
    } catch (err) {
      setChatHistory(prev => [
        ...prev,
        {
          sender: 'bot',
          text: `सर्वर से संपर्क करने में समस्या हुई। कृपया दोबारा प्रयास करें।`
        }
      ]);
    } finally {
      setIsAnswering(false);
    }
  };

  // Text to Speech
  const handleSpeakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  // Copy full transcript
  const handleCopyTranscript = () => {
    const fullText = activeChunks.map(c => `[${c.timestamp}] ${c.text}`).join('\n');
    navigator.clipboard.writeText(fullText);
    setCopiedTranscript(true);
    setTimeout(() => setCopiedTranscript(false), 2000);
  };

  // Filtered transcript search
  const filteredChunks = activeChunks.filter(c => 
    !transcriptSearch || c.text.toLowerCase().includes(transcriptSearch.toLowerCase())
  );

  return (
    <div className="py-8 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Breadcrumb & Backend Status */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-amber-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-rose-600 font-bold">YouTube Video RAG</span>
          </div>

          <div className="flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
            <span className={`w-2.5 h-2.5 rounded-full ${backendOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <span className="font-mono text-slate-700 font-semibold">{backendStatusText}</span>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200 mb-3 shadow-2xs">
            <YoutubeIcon className="w-4 h-4 text-rose-600" />
            <span>AI-Powered YouTube Video Retrieval-Augmented Generation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-3">
            "Paste the YouTube URL and ask anything in your mother tongue"
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Indexes the video transcript with timestamps to answer your queries in your preferred language using true Retrieval-Augmented Generation (RAG).
          </p>
        </div>

        {/* Input Field for URL, Language Selection, and Submit Button (As Requested by User) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xl max-w-4xl mx-auto">
          <form onSubmit={handleProcessVideo} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              
              {/* 1. YouTube URL Input */}
              <div className="md:col-span-7">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                  <YoutubeIcon className="w-4 h-4 text-rose-600" />
                  YouTube Video URL
                </label>
                <input
                  type="url"
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  required
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all shadow-2xs"
                />
              </div>

              {/* 2. Language Selection Button / Dropdown */}
              <div className="md:col-span-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-indigo-600" />
                  Select Preferred Language
                </label>
                <select
                  value={targetLang}
                  onChange={(e) => {
                    setTargetLang(e.target.value);
                    onSelectLang(e.target.value);
                  }}
                  className="w-full py-3 px-4 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all shadow-2xs cursor-pointer"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.native} ({lang.name})
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* 3. Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <span className="text-xs text-slate-400">
                RAG Engine: <strong className="text-slate-700">Gemini Flash • Real Subtitle Extraction</strong>
              </span>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                {isProcessing ? 'Fetching Transcript & Indexing...' : 'Submit & Index Video'}
              </button>
            </div>

          </form>

          {/* Quick Click Sample URLs */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-400">Try Sample Video URLs:</span>
            {[
              { title: "Neural Networks (3Blue1Brown)", url: "https://www.youtube.com/watch?v=aircAruvnKk" },
              { title: "Photosynthesis for Kids", url: "https://www.youtube.com/watch?v=UPBMG5EYydo" },
              { title: "Gravity & Free Fall", url: "https://www.youtube.com/watch?v=EwY6p-r_hyU" }
            ].map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSelectPreset(sample.url)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  videoUrlInput === sample.url
                    ? 'bg-rose-100 text-rose-900 border-rose-300 font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200'
                }`}
              >
                {sample.title}
              </button>
            ))}
          </div>

          {errorMessage && (
            <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* ACTIVE RAG WORKSPACE: RENDERED ONCE TRANSCRIPT IS LOADED */}
        {activeVideoId && (
          <div className="space-y-6 animate-in fade-in duration-500">
            
            {/* Indexing Status Header */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-indigo-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-emerald-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {activeTitle}
                  </h3>
                  <p className="text-xs text-emerald-800">
                    Transcript indexed ({activeChunks.length} segments with timestamps) • Target Language: <strong>{selectedLangMeta.native}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyTranscript}
                  className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl transition-all shadow-2xs cursor-pointer"
                >
                  {copiedTranscript ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedTranscript ? 'Copied Transcript' : 'Copy Transcript'}</span>
                </button>
              </div>
            </div>

            {/* 2-Column Dedicated RAG Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Video Player & Searchable Transcript */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Embedded YouTube Player */}
                <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xl">
                  <div className="rounded-2xl overflow-hidden shadow border border-slate-200 bg-black aspect-video relative mb-3">
                    <iframe
                      src={`https://www.youtube.com/embed/${activeVideoId}?rel=0`}
                      title={activeTitle}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                    <span className="flex items-center gap-1 font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      <Clock className="w-3.5 h-3.5" /> Active Timestamp: [{activeTimestamp}]
                    </span>
                    <span className="text-slate-400">Click timestamps to jump</span>
                  </div>
                </div>

                {/* Searchable Transcript Viewer */}
                <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xl flex flex-col h-[380px]">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      <span>Video Transcript ({activeChunks.length})</span>
                    </div>
                  </div>

                  {/* Transcript Search */}
                  <div className="relative mb-3">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search within transcript..."
                      value={transcriptSearch}
                      onChange={(e) => setTranscriptSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  {/* Transcript List */}
                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                    {filteredChunks.map((chunk, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveTimestamp(chunk.timestamp)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                          activeTimestamp === chunk.timestamp
                            ? 'bg-amber-50 border-amber-300 text-slate-900 font-semibold shadow-2xs'
                            : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded shrink-0">
                          [{chunk.timestamp}]
                        </span>
                        <p className="leading-relaxed flex-1 text-[11px] sm:text-xs">
                          {chunk.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Pure RAG Q&A Assistant */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xl flex flex-col h-[650px]">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900">
                        Ask Questions in {selectedLangMeta.native}
                      </h2>
                      <p className="text-xs text-slate-400">
                        Answers strictly grounded in video transcript with timestamp citations
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Question Chips */}
                <div className="mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Suggested Questions:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "इस वीडियो के मुख्य बिंदु क्या हैं?",
                      "इस वीडियो में दी गई मुख्य प्रक्रिया को समझाएं",
                      "वीडियो के मुख्य निष्कर्ष क्या हैं?"
                    ].map((q, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAskRAG(q)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 border border-slate-200 text-xs font-semibold text-slate-700 transition-all cursor-pointer text-left"
                      >
                        💬 {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Message Stream */}
                <div 
                  ref={chatContainerRef}
                  className="flex-1 overflow-y-auto space-y-4 p-2 bg-slate-50/50 rounded-2xl border border-slate-100 mb-4"
                >
                  {chatHistory.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-rose-600 text-white ml-8 rounded-tr-none'
                          : 'bg-white border border-slate-200 text-slate-800 mr-4 rounded-tl-none shadow-2xs'
                      }`}
                    >
                      <p className="font-medium whitespace-pre-line">{msg.text}</p>
                      
                      {/* Quoted Transcript Evidence Box */}
                      {msg.quote && (
                        <div className="mt-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs leading-relaxed italic">
                          <span className="font-bold text-slate-700 not-italic block mb-0.5">
                            Quoted from Transcript:
                          </span>
                          "{msg.quote}"
                        </div>
                      )}

                      {/* Timestamp Citation & Audio Listen Button */}
                      {msg.sender === 'bot' && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                          {msg.timestamp && (
                            <button
                              onClick={() => setActiveTimestamp(msg.timestamp)}
                              className="flex items-center gap-1 font-mono text-rose-700 font-bold bg-rose-50 px-2 py-0.5 rounded border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer"
                            >
                              <Clock className="w-3 h-3" /> Cited [{msg.timestamp}]
                            </button>
                          )}
                          <button
                            onClick={() => handleSpeakText(msg.text)}
                            className="text-amber-700 hover:text-amber-800 font-bold flex items-center gap-1 cursor-pointer ml-auto"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Listen Audio
                          </button>
                        </div>
                      )}
                    </div>
                  ))}

                  {isAnswering && (
                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-500 flex items-center gap-2 animate-pulse shadow-2xs">
                      <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                      <span>Retrieving transcript context & generating answer in {selectedLangMeta.native}...</span>
                    </div>
                  )}
                </div>

                {/* Query Input Box */}
                <form onSubmit={(e) => { e.preventDefault(); handleAskRAG(); }} className="flex gap-2">
                  <input
                    type="text"
                    value={queryInput}
                    onChange={(e) => setQueryInput(e.target.value)}
                    placeholder={`Ask any question about this video in ${selectedLangMeta.native} or English...`}
                    className="flex-grow px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all shadow-2xs"
                  />
                  <button
                    type="submit"
                    disabled={isAnswering || !queryInput.trim()}
                    className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shrink-0 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 shadow-md transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Ask RAG</span>
                  </button>
                </form>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
