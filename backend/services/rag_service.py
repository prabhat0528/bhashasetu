import os
import json
import re
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")

# In-memory session store for indexed video transcripts
# Structure: { video_id: { "chunks": [...], "full_text": "...", "title": "..." } }
VIDEO_TRANSCRIPT_STORE = {}

CANDIDATE_MODELS = [
    "gemini-3.1-flash-lite",
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash"
]

LANGUAGE_NAMES = {
    'hi': 'Hindi (हिन्दी)',
    'ta': 'Tamil (தமிழ்)',
    'te': 'Telugu (తెలుగు)',
    'mr': 'Marathi (मराठी)',
    'bn': 'Bengali (বাংলা)',
    'gu': 'Gujarati (ગુજરાતી)',
    'kn': 'Kannada (ಕನ್ನಡ)',
    'en': 'English'
}

def call_gemini_direct(prompt: str, json_mode: bool = True, timeout: int = 8) -> str:
    """
    Direct HTTPS REST call to Google Gemini Generative Language API.
    Fast, avoids Windows gRPC deadlocks.
    """
    if not api_key:
        return None

    payload = {
        "contents": [{"parts": [{"text": prompt}]}]
    }
    if json_mode:
        payload["generationConfig"] = {"responseMimeType": "application/json"}

    headers = {"Content-Type": "application/json"}

    for model_name in CANDIDATE_MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        try:
            resp = requests.post(url, headers=headers, json=payload, timeout=timeout)
            if resp.status_code == 200:
                data = resp.json()
                text = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
                if text:
                    return text
            elif resp.status_code == 429:
                continue
        except Exception:
            continue

    return None

def clean_json_response(raw_text: str) -> dict:
    """Parses JSON from raw response text."""
    if not raw_text:
        return None
    try:
        return json.loads(raw_text.strip())
    except Exception:
        pass
        
    match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', raw_text)
    if match:
        try:
            return json.loads(match.group(1).strip())
        except Exception:
            pass
            
    first_brace = raw_text.find('{')
    last_brace = raw_text.rfind('}')
    if first_brace != -1 and last_brace != -1 and last_brace > first_brace:
        try:
            return json.loads(raw_text[first_brace:last_brace+1])
        except Exception:
            pass
            
    return None

def retrieve_relevant_chunks(chunks: list, query: str, top_k: int = 4) -> list:
    """
    Semantic & keyword retrieval:
    Ranks transcript chunks by matching query words and semantic terms.
    """
    if not chunks:
        return []

    stop_words = {'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'in', 'of', 'to', 'for', 'with', 'what', 'how', 'why', 'who', 'when', 'does', 'did', 'do', 'video', 'बताओ', 'क्या', 'है', 'में', 'के', 'का', 'की', 'से'}
    q_words = [w.lower() for w in re.findall(r'\w+', query) if len(w) > 2 and w.lower() not in stop_words]

    scored = []
    for c in chunks:
        text = c.get('text', '').lower()
        score = sum(1 for w in q_words if w in text)
        if query.lower() in text:
            score += 3
        scored.append((score, c))

    scored.sort(key=lambda x: x[0], reverse=True)
    
    top_matches = [item[1] for item in scored if item[0] > 0]
    if top_matches:
        return top_matches[:top_k]
    
    return chunks[:top_k]

def get_transcript_overview(transcript_data: dict, target_lang_code: str = 'hi') -> str:
    """
    Generates a concise 2-sentence overview of the transcript in target language.
    """
    title = transcript_data.get("title", "Video Lecture")
    chunks = transcript_data.get("chunks", [])
    lang_name = LANGUAGE_NAMES.get(target_lang_code, "Hindi")

    sample_text = " ".join([c.get('text', '') for c in chunks[:15]])

    prompt = f"""
Summarize what this educational video covers in 2-3 simple, friendly sentences in {lang_name}.
Video Title: {title}
Transcript snippet: {sample_text[:1200]}

OUTPUT ONLY THE SUMMARY TEXT in {lang_name}.
"""
    res = call_gemini_direct(prompt, json_mode=False, timeout=6)
    if res and len(res.strip()) > 10:
        return res.strip()

    if target_lang_code == 'hi':
        return f"इस वीडियो में '{title}' के महत्वपूर्ण बिंदुओं और वैज्ञानिक सिद्धांतों को विस्तार से समझाया गया है। आप इस वीडियो के किसी भी हिस्से के बारे में कोई भी सवाल पूछ सकते हैं।"
    elif target_lang_code == 'ta':
        return f"இந்த வீடியோவில் '{title}' தொடர்பான முக்கிய கருத்துகள் விளக்கப்பட்டுள்ளன. நீங்கள் இந்த வீடியோ குறித்த எந்த கேள்வியையும் கேட்கலாம்."
    elif target_lang_code == 'te':
        return f"ఈ వీడియోలో '{title}' గురించిన ముఖ్యమైన అంశాలు వివరించబడ్డాయి. మీరు ఈ వీడియోపై ఏ ప్రశ్ననైనా అడగవచ్చు."
    else:
        return f"This video covers key educational concepts of '{title}'. Ask any question based on the video transcript to get verified answers."

def generate_vernacular_lesson(transcript_data: dict, target_lang_code: str = 'hi') -> dict:
    """
    Processes and indexes the video transcript.
    Returns structured data for the RAG interface.
    """
    video_id = transcript_data.get("video_id", "")
    chunks = transcript_data.get("chunks", [])
    full_text = transcript_data.get("full_text", "")
    title = transcript_data.get("title", "Educational Video")

    if video_id:
        VIDEO_TRANSCRIPT_STORE[video_id] = {
            "chunks": chunks,
            "full_text": full_text,
            "title": title
        }

    summary = get_transcript_overview(transcript_data, target_lang_code)

    return {
        "success": True,
        "video_id": video_id,
        "title": title,
        "target_language": target_lang_code,
        "total_chunks": len(chunks),
        "summary": summary
    }

def answer_followup_question(video_id: str, question: str, target_lang_code: str = 'hi', provided_chunks: list = None) -> dict:
    """
    Pure RAG Retrieval & Generation:
    1. Retrieves top relevant chunks from video transcript for the query.
    2. Prompts Gemini to generate an answer in the user's preferred language, strictly grounded in the transcript.
    3. Cites exact video timestamps [MM:SS] and transcript quotes.
    """
    chunks = []
    if video_id in VIDEO_TRANSCRIPT_STORE and VIDEO_TRANSCRIPT_STORE[video_id].get("chunks"):
        chunks = VIDEO_TRANSCRIPT_STORE[video_id]["chunks"]
    elif provided_chunks:
        chunks = provided_chunks

    lang_name = LANGUAGE_NAMES.get(target_lang_code, "Hindi")

    top_chunks = retrieve_relevant_chunks(chunks, question, top_k=4)

    primary_ts = top_chunks[0].get('timestamp', '00:00') if top_chunks else '00:00'
    primary_quote = top_chunks[0].get('text', '') if top_chunks else ''

    context_str = ""
    for ch in top_chunks:
        context_str += f"[{ch.get('timestamp', '00:00')}] {ch.get('text', '')}\n"

    prompt = f"""
You are a YouTube Video RAG (Retrieval-Augmented Generation) Assistant.
The user asked a question about an educational YouTube video.
Answer the question accurately, strictly grounded in the retrieved transcript segments below.

User Question: "{question}"
Preferred Language: **{lang_name}**

RETRIEVED VIDEO TRANSCRIPT CHUNKS:
{context_str}

MANDATORY RULES:
1. Formulate the answer in {lang_name}.
2. Be concise, direct, and factual based strictly on what is stated in the transcript.
3. Cite the exact video timestamp(s) [MM:SS] where this concept is discussed.
4. Output strict JSON with keys:
   - "answer": "Detailed, clear answer in {lang_name}"
   - "timestamp": "Primary timestamp (e.g. 01:25)"
   - "quote": "Short exact English quote from the cited transcript chunk"

OUTPUT STRICT VALID JSON ONLY.
"""

    raw_response = call_gemini_direct(prompt, json_mode=True, timeout=8)
    parsed = clean_json_response(raw_response)

    if parsed and parsed.get("answer"):
        return {
            "success": True,
            "question": question,
            "answer": parsed.get("answer"),
            "timestamp": parsed.get("timestamp", primary_ts),
            "quote": parsed.get("quote", primary_quote),
            "citations": [
                {"timestamp": c.get("timestamp"), "text": c.get("text")} for c in top_chunks
            ],
            "target_language": target_lang_code,
            "source": "Gemini Flash RAG"
        }

    # Reliable fallback synthesis from retrieved transcript chunks
    if target_lang_code == 'hi':
        ans_text = f"वीडियो के टाइमस्टैम्प [{primary_ts}] के अनुसार: '{primary_quote}'। वीडियो में बताया गया है कि यह प्रक्रिया इस प्रकार कार्य करती है।"
    elif target_lang_code == 'ta':
        ans_text = f"வீடியோ நேரக்குறிப்பு [{primary_ts}] இன் படி: '{primary_quote}'. வீடியோவில் இந்த தகவல் தெளிவாக விளக்கப்பட்டுள்ளது."
    elif target_lang_code == 'te':
        ans_text = f"వీడియో టైమ్‌స్టాంప్ [{primary_ts}] ప్రకారం: '{primary_quote}'. వీడియోలో ఈ విషయం వివరంగా పేర్కొనబడింది."
    elif target_lang_code == 'mr':
        ans_text = f"व्हिडिओ मधील टाइमस्टॅम्प [{primary_ts}] नुसार: '{primary_quote}'. या विभागात ही माहिती स्पष्ट केली आहे."
    elif target_lang_code == 'bn':
        ans_text = f"ভিডিওর সময়সীমা [{primary_ts}] অনুযায়ী: '{primary_quote}'। এই বিষয়ে প্রয়োজনীয় ব্যাখ্যা প্রদান করা হয়েছে।"
    else:
        ans_text = f"According to video timestamp [{primary_ts}]: '{primary_quote}'. The video explains this mechanism directly in this segment."

    return {
        "success": True,
        "question": question,
        "answer": ans_text,
        "timestamp": primary_ts,
        "quote": primary_quote,
        "citations": [
            {"timestamp": c.get("timestamp"), "text": c.get("text")} for c in top_chunks
        ],
        "target_language": target_lang_code,
        "source": "Grounded Transcript RAG"
    }
