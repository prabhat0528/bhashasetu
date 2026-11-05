export const SUPPORTED_LANGUAGES = [
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', region: 'North & Central India', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', region: 'Tamil Nadu & Puducherry', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', region: 'Andhra Pradesh & Telangana', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', region: 'Maharashtra', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', region: 'West Bengal & Tripura', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', region: 'Gujarat', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', region: 'Karnataka', flag: '🇮🇳' },
  { code: 'en', name: 'English', native: 'English', region: 'All India / Global', flag: '🌐' },
];

export const HERO_HEADLINES = [
  { lang: 'हिन्दी', text: 'कक्षा की पढ़ाई, अब अपनी मातृभाषा में समझें।' },
  { lang: 'தமிழ்', text: 'வகுப்பறை பாடங்களை உங்கள் தாய்மொழியில் எளிதாக கற்கலாம்.' },
  { lang: 'తెలుగు', text: 'తరగతి పాఠాలను మీ మాతృభాషలో సులభంగా నేర్చుకోండి.' },
  { lang: 'मराठी', text: 'शाळेतील संकल्पना आता स्वतःच्या मातृभाषेत शिका.' },
  { lang: 'বাংলা', text: 'শ্রেণিকক্ষের জটিল পড়াশোনা এখন নিজের মাতৃভাষায় শিখুন।' },
  { lang: 'English', text: 'Bridge Classroom Concepts with Generative Vernacular Pedagogy.' },
];

export const QUICK_ADAPTER_EXAMPLES = [
  {
    id: 'photosynthesis',
    topic: 'Photosynthesis',
    subject: 'Science • Grade 4',
    textbookSnippet: 'Photosynthesis is the endothermic biochemical process whereby chlorophyllic plants convert incident solar photon flux and ambient carbon dioxide into chemical hexose polysaccharides and molecular oxygen.',
    vernacularAdaptations: {
      hi: {
        title: 'पीपल दादा की धूप वाली रसोई 🍃☀️',
        analogy: 'जैसे माँ रसोई में चूल्हा जलाकर स्वादिष्ट रोटी बनाती हैं, वैसे ही हरी पत्तियाँ धूप और पानी से अपना भोजन बनाती हैं!',
        explanation: 'पौधों की पत्तियाँ धूप की किरणों को पकड़ती हैं, मिट्टी से जल लेती हैं और हवा से कार्बन डाइऑक्साइड लेकर मीठा भोजन बनाती हैं। बदले में वे हमें ताज़ी ऑक्सीजन हवा देती हैं जिससे हम साँस लेते हैं।',
        keyTerms: [
          { en: 'Chlorophyll', vern: 'हरित लवक (पत्तियों का हरा रंग)' },
          { en: 'Sunlight', vern: 'सूर्य का प्रकाश' },
          { en: 'Oxygen', vern: 'प्राणवायु (ऑक्सीजन)' }
        ]
      },
      ta: {
        title: 'மரங்களின் சமையலறை ரகசியம் 🍃☀️',
        analogy: 'அம்மா அடுப்படியில் சுவையான உணவு சமைப்பது போல, மரங்களின் பச்சை இலைகள் சூரிய ஒளியைப் பயன்படுத்தி உணவு சமைக்கின்றன!',
        explanation: 'பச்சை இலைகள் சூரிய ஒளி, காற்று, மற்றும் வேர்கள் மூலம் உறிஞ்சப்படும் தண்ணீரைப் பயன்படுத்தி ஸ்டார்ச் என்ற உணவைத் தயாரிக்கின்றன. மனிதர்கள் சுவாசிக்கத் தேவையான சுத்தமான ஆக்சிஜனையும் வெளியிடுகின்றன.',
        keyTerms: [
          { en: 'Chlorophyll', vern: 'பச்சையம்' },
          { en: 'Sunlight', vern: 'சூரிய ஒளி' },
          { en: 'Oxygen', vern: 'உயிர்வளி (ஆக்சிஜன்)' }
        ]
      },
      te: {
        title: 'చెట్ల ఆకుల మాయా వంటగది 🍃☀️',
        analogy: 'అమ్మ వంటింట్లో బియ్యం, నీరు, మంటతో అన్నం వండినట్లే, చెట్ల ఆకులు ఎండతో ఆహారం వండుకుంటాయి!',
        explanation: 'చెట్ల ఆకులలో ఉండే పచ్చని పదార్థం ఎండను పీల్చుకుని, గాలిలోని కార్బన్ డయాక్సైడ్, వేర్ల నీటితో ఆహారాన్ని తయారుచేస్తుంది. మనకు ప్రాణవాయువైన ఆక్సిజన్‌ను అందిస్తుంది.',
        keyTerms: [
          { en: 'Chlorophyll', vern: 'పత్రహరితం' },
          { en: 'Sunlight', vern: 'సూర్యరశ్మి' },
          { en: 'Oxygen', vern: 'ప్రాణవాయువు' }
        ]
      },
      mr: {
        title: 'झाडांची उन्हातील स्वयंपाकघर 🍃☀️',
        analogy: 'आई जशी चुलीवर किंवा गॅसवर गरम भाकरी करते, तशीच हिरवी पाने उन्हाच्या मदतीने स्वतःचे जेवण बनवतात!',
        explanation: 'झाडांच्या पानांमध्ये हिरवा रंग असतो. पाने सूर्यप्रकाश आणि मुळांनी शोषून घेतलेले पाणी एकत्र करून गोड अन्न तयार करतात आणि आपल्याला श्वास घेण्यासाठी शुद्ध ऑक्सिजन देतात.',
        keyTerms: [
          { en: 'Chlorophyll', vern: 'हरितद्रव्य' },
          { en: 'Sunlight', vern: 'सूर्यप्रकाश' },
          { en: 'Oxygen', vern: 'प्राणवायू' }
        ]
      },
      en: {
        title: 'The Tree\'s Sunshine Kitchen 🍃☀️',
        analogy: 'Just like making a delicious meal at home, green leaves use sunlight and water to cook their own food!',
        explanation: 'Green leaves absorb sunlight, take water from roots and air from surroundings to make glucose for energy, releasing crisp fresh oxygen for all of us to breathe.',
        keyTerms: [
          { en: 'Chlorophyll', vern: 'Green pigment in leaves' },
          { en: 'Sunlight', vern: 'Solar energy source' },
          { en: 'Oxygen', vern: 'Air we breathe' }
        ]
      }
    }
  },
  {
    id: 'gravity',
    topic: 'Gravity & Free Fall',
    subject: 'Physics • Grade 5',
    textbookSnippet: 'Newtonian gravitational acceleration exerts a mutual attractive force directly proportional to masses and inversely proportional to the square of Euclidean separation distance.',
    vernacularAdaptations: {
      hi: {
        title: 'राजू और बाग का टपका आम 🥭🌍',
        analogy: 'जब पेड़ से आम टूटता है तो वह आसमान में क्यों नहीं उड़ जाता? क्योंकि धरती माँ का एक अदृश्य जादू का हाथ उसे नीचे खींचता है!',
        explanation: 'पृथ्वी हर वस्तु को अपनी ओर खींचती है। इसी खिंचाव को हम गुरुत्वाकर्षण कहते हैं। यही कारण है कि गेंद उछालने पर वापस हमारे हाथों में आती है।',
        keyTerms: [
          { en: 'Gravity', vern: 'गुरुत्वाकर्षण (धरती का खिंचाव)' },
          { en: 'Mass', vern: 'द्रव्यमान (वजन/भार)' },
          { en: 'Force', vern: 'बल' }
        ]
      },
      ta: {
        title: 'கீழே விழும் மாம்பழத்தின் ரகசியம் 🥭🌍',
        analogy: 'மரத்திலிருந்து விழும் மாம்பழம் வானத்தை நோக்கிப் போகாமல் தரையில் விழுவது ஏன்? பூமியிடம் ஒரு கண்ணுக்குத் தெரியாத காந்த ஈர்ப்பு சக்தி உள்ளது!',
        explanation: 'பூமி தன் மீதுள்ள அனைத்து பொருட்களையும் தன் மையத்தை நோக்கி இழுக்கிறது. இந்த ஈர்ப்பு விசை தான் நாம் தரையில் நிலையாக நிற்கவும் உதவுகிறது.',
        keyTerms: [
          { en: 'Gravity', vern: 'புவியீர்ப்பு விசை' },
          { en: 'Weight', vern: 'பொருளின் எடை' },
          { en: 'Attraction', vern: 'ஈர்ப்பு ஆற்றல்' }
        ]
      },
      te: {
        title: 'చెట్టు నుండి రాలిన మామిడికాయ 🥭🌍',
        analogy: 'చెట్టు మీద నుండి పండిన పండు కిందకే ఎందుకు పడుతుంది? భూమికి ఉండే ఒక అదృశ్య ఆకర్షణ శక్తి వల్లే!',
        explanation: 'భూమి సమస్త వస్తువులను తనవైపు లాక్కునే సహజ శక్తినే గురుత్వాకర్షణ అంటారు. అందుకే మనం గాల్లోకి ఎగిరినా తిరిగి భూమిపైకే చేరతాము.',
        keyTerms: [
          { en: 'Gravity', vern: 'గురుత్వాకర్షణ శక్తి' },
          { en: 'Force', vern: 'బలము' },
          { en: 'Earth Center', vern: 'భూ కేంద్రం' }
        ]
      },
      mr: {
        title: 'झाडावरून पडणारा गोड आंबा 🥭🌍',
        analogy: 'झाडावरून पडणारा आंबा आकाशात का जात नाही? कारण पृथ्वी मातेचा एक अदृश्य प्रेमाचा हात त्याला खाली ओढतो!',
        explanation: 'पृथ्वी प्रत्येक वस्तूला आपल्या केंद्राकडे खेचते. या नैसर्गिक शक्तीला गुरुत्वाकर्षण म्हणतात. त्यामुळेच चेंडू वर फेकला तरी खालीच येतो.',
        keyTerms: [
          { en: 'Gravity', vern: 'गुरुत्वाकर्षण' },
          { en: 'Weight', vern: 'वजन' },
          { en: 'Force', vern: 'बल' }
        ]
      },
      en: {
        title: 'The Falling Mango Secret 🥭🌍',
        analogy: 'Why does a ripe mango fall straight to the grass instead of floating to the clouds? Earth has an invisible pulling magnet!',
        explanation: 'Gravity is the natural force that pulls all objects towards the center of Earth, keeping our feet on the ground and rain falling downwards.',
        keyTerms: [
          { en: 'Gravity', vern: 'Earth\'s invisible pull' },
          { en: 'Mass', vern: 'Amount of matter' },
          { en: 'Force', vern: 'Push or pull action' }
        ]
      }
    }
  },
  {
    id: 'fractions',
    topic: 'Fractions & Division',
    subject: 'Mathematics • Grade 3',
    textbookSnippet: 'A fraction represents a numerical ratio of an integer numerator over a non-zero denominator denoting proportional part-to-whole partition.',
    vernacularAdaptations: {
      hi: {
        title: 'मीना और गोल-मटोल रोटी का बँटवारा 🫓👧👦',
        analogy: 'एक गरम रोटी को जब दो भाई-बहनों में बराबर आधा-आधा बाँटते हैं, तो हर एक को मिली आधी रोटी यानी 1/2!',
        explanation: 'भिन्न (Fraction) किसी पूरी चीज़ के बराबर टुकड़ों को दिखाने का आसान तरीका है। अगर 4 दोस्तों में 1 सेब बराबर बाँटना हो, तो हर दोस्त को 1/4 हिस्सा मिलेगा।',
        keyTerms: [
          { en: 'Fraction', vern: 'भिन्न (हिस्सा)' },
          { en: 'Numerator', vern: 'अंश (ऊपर की संख्या)' },
          { en: 'Denominator', vern: 'हर (कुल बराबर हिस्से)' }
        ]
      },
      ta: {
        title: 'மீனாவின் தோசை பகிர்வு 🫓👧👦',
        analogy: 'ஒரு வட்ட தோசையை நான்கு நண்பர்கள் சரிசமமாகப் பிரித்தால், ஒவ்வொருவருக்கும் கிடைக்கும் பங்கு 1/4 (கால் பங்கு)!',
        explanation: 'பின்னம் என்பது ஒரு முழுப் பொருளை சம பாகங்களாகப் பிரித்துக் குறிக்கும் எளிய கணித முறையாகும். மேலிருக்கும் எண் பெற்ற பங்கையும், கீழிருக்கும் எண் மொத்த சம பங்குகளையும் குறிக்கும்.',
        keyTerms: [
          { en: 'Fraction', vern: 'பின்னம்' },
          { en: 'Numerator', vern: 'தொகுதி' },
          { en: 'Denominator', vern: 'பகுதி' }
        ]
      },
      te: {
        title: 'అమ్మ పెట్టిన దోశె వాటా 🫓👧👦',
        analogy: 'ఒక గుండ్రని దోశెను ఇద్దరు పిల్లలు సమానంగా పంచుకుంటే, ఒక్కొక్కరికి వచ్చే సగం భాగమే 1/2!',
        explanation: 'భిన్నం అంటే ఒక పూర్తి వస్తువును సమాన భాగాలుగా పంచుకోవడం. పైన ఉండే సంఖ్య లవం, క్రింద ఉండే మొత్తం భాగాల సంఖ్య హారం.',
        keyTerms: [
          { en: 'Fraction', vern: 'భిన్నం' },
          { en: 'Numerator', vern: 'లవం' },
          { en: 'Denominator', vern: 'హారం' }
        ]
      },
      mr: {
        title: 'गरम पोळीची समान वाटणी 🫓👧👦',
        analogy: 'आईने एका पोळीचे चार समान तुकडे केले, तर प्रत्येक मित्राला मिळाला 1/4 म्हणजे पाव भाग!',
        explanation: 'अपूर्णांक म्हणजे एखाद्या संपूर्ण वस्तूचे समान भाग दाखवणारी सोपी पद्धत. वरील संख्या म्हणजे घेतलेला भाग आणि खालील संख्या म्हणजे एकूण समान तुकडे.',
        keyTerms: [
          { en: 'Fraction', vern: 'अपूर्णांक' },
          { en: 'Numerator', vern: 'अंश' },
          { en: 'Denominator', vern: 'छेद' }
        ]
      },
      en: {
        title: 'Sharing the Round Roti Fairly 🫓👧👦',
        analogy: 'When one fresh roti is divided equally between two hungry friends, each receives 1/2 of the whole roti!',
        explanation: 'A fraction simply represents equal slices of a whole item. The top number shows how many slices you take, and the bottom number shows total equal slices.',
        keyTerms: [
          { en: 'Fraction', vern: 'Part of a whole' },
          { en: 'Numerator', vern: 'Top count of pieces' },
          { en: 'Denominator', vern: 'Total equal pieces' }
        ]
      }
    }
  }
];

export const LEARNING_CYCLE_STEPS = [
  {
    step: '01',
    title: 'Teacher Input',
    vernacularTitle: 'शिक्षक इनपुट (आवाज या टेक्स्ट)',
    badge: 'Input Phase',
    icon: 'Mic',
    desc: 'Educator inputs curriculum topic, textbook paragraph, or speaks natural speech via Vernacular STT.',
    tech: 'Bhashini / Whisper STT + Multi-format parser'
  },
  {
    step: '02',
    title: 'AI Understanding',
    vernacularTitle: 'एआई समझ व विश्लेषण',
    badge: 'Cognitive Parsing',
    icon: 'Brain',
    desc: 'LangChain decomposes core pedagogical objectives, Bloom’s taxonomy level, and target grade difficulty.',
    tech: 'LangChain Extraction Chain + Semantic Chunking'
  },
  {
    step: '03',
    title: 'Vernacular Adaptation',
    vernacularTitle: 'मातृभाषा अनुकूलन व स्थानीय उदाहरण',
    badge: 'Pedagogy Engine',
    icon: 'Sparkles',
    desc: 'Bypasses literal translation: replaces Western textbook metaphors with local Indian cultural stories and idioms.',
    tech: 'Culturally-Grounded Vernacular Adapter Prompts'
  },
  {
    step: '04',
    title: 'Story-Based Learning',
    vernacularTitle: 'कथा-आधारित संवादात्मक शिक्षण',
    badge: 'Engagement Core',
    icon: 'BookOpen',
    desc: 'Transforms concept into an illustrated audio narrative accompanied by real-time synchronized text-to-speech.',
    tech: 'Conversational LLM + Indic TTS Engine'
  },
  {
    step: '05',
    title: 'Quiz & Assessment',
    vernacularTitle: 'मातृभाषा में प्रश्नोत्तरी व त्वरित फीडबैक',
    badge: 'Active Recall',
    icon: 'CheckCircle2',
    desc: 'Auto-generates 3-5 gamified bilingual questions with instant voice/visual feedback and mistake explanations.',
    tech: 'LangChain Few-Shot Assessment Generator'
  },
  {
    step: '06',
    title: 'Progress & Insights',
    vernacularTitle: 'प्रगति ट्रैकिंग व शिक्षण सुधार',
    badge: 'Teacher Loop',
    icon: 'LineChart',
    desc: 'Visualizes student comprehension bottlenecks, vocabulary retention, and guides teachers on next lessons.',
    tech: 'MongoDB Analytics + Teacher Copilot Dashboard'
  }
];

export const INTERACTIVE_STORIES = [
  {
    id: 'story-water-cycle',
    title: 'नन्हीं बूँद चिंकू की आसमानी सैर',
    titleEn: 'Little Waterdrop Chinku’s Sky Adventure',
    grade: 'Grade 3-4',
    subject: 'Environmental Science',
    audioDuration: '2 min 15 sec',
    audioSpeaker: 'Dadi Amma (Grandmother voice)',
    chapters: [
      {
        page: 1,
        imagePrompt: 'A smiling cartoon water droplet sitting happily in a village pond with ducks and lotus flowers under a warm sun',
        textHi: 'गाँव के तालाब में एक छोटी सी पानी की बूँद रहती थी, जिसका नाम था चिंकू। एक दिन सूरज चाचा ने खूब तेज चमकना शुरू किया।',
        textTa: 'கிராமத்துக் குளத்தில் சிங்கு என்ற குட்டி நீர்த்துளி மகிழ்ச்சியாக வாழ்ந்து வந்தது. ஒரு நாள் சூரியன் பிரகாசமாக வெப்பத்தை வீசியது.',
        textTe: 'గ్రామంలోని చెరువులో చింకూ అనే చిన్న నీటి బొట్టు ఉండేది. ఒక రోజు సూర్యుడు బాగా వేడి వెలుగులు కురిపించాడు.',
        textEn: 'In a peaceful village pond lived a tiny, playful water drop named Chinku. One bright morning, Uncle Sun began to shine warmly.',
        conceptTag: 'Evaporation (वाष्पीकरण)'
      },
      {
        page: 2,
        imagePrompt: 'The water droplet turning into light floating vapor and ascending with other drops into fluffy white clouds',
        textHi: 'सूरज की गर्मी से चिंकू हल्की हो गई और भाप बनकर आसमान में उड़ने लगी। ऊपर जाकर वह बादलों के झूले में अपने दोस्तों से मिली।',
        textTa: 'சூரிய வெப்பத்தால் சிங்கு நீராவி போல் லேசாகி வானத்தில் பறந்தது. மேலே சென்று மேகக் கூட்டத்தில் தன் நண்பர்களை சந்தித்தது.',
        textTe: 'సూర్యుని వేడితో చింకూ ఆవిరిగా మారి తేలికగా ఆకాశంలోకి ఎగిరింది. అక్కడ మేఘాలలో తన స్నేహితులను కలిసింది.',
        textEn: 'Warmed by the sunlight, Chinku became light as a feather, transforming into invisible vapor and soaring high into the clouds.',
        conceptTag: 'Condensation (संघनन)'
      },
      {
        page: 3,
        imagePrompt: 'Heavy gray clouds releasing cool raindrops over green farmer fields, with dancing peacocks',
        textHi: 'जब बादल ठंडे और भारी हो गए, तो चिंकू बारिश की छम-छम बूँद बनकर किसान रामू के हरे-भरे खेत में हँसते हुए नीचे आ गिरी!',
        textTa: 'மேகம் குளிர்ந்து கனமானதும், சிங்கு மழைத்துளியாக மாறி விவசாயியின் பசுமையான நெல் வயலில் மகிழ்ச்சியாகக் குதித்தது!',
        textTe: 'మేఘం చల్లబడి బరువెక్కగానే, చింకూ వాన చినుకుగా మారి రైతు పొలంలో పచ్చని పైరుపైకి ఆనందంగా రాలింది!',
        textEn: 'When the clouds cooled and grew heavy, Chinku happily danced down as a refreshing raindrop onto Farmer Ramu’s emerald paddy field!',
        conceptTag: 'Precipitation (वर्षा)'
      }
    ]
  }
];

export const SAMPLE_QUIZZES = [
  {
    id: 'q1',
    topic: 'Photosynthesis',
    questionHi: 'पौधों की पत्तियाँ धूप और पानी की मदद से अपना भोजन बनाती हैं। पत्तियों के इस हरे रंग को क्या कहते हैं?',
    questionTa: 'தாவரங்களின் இலைகள் சூரிய ஒளி மற்றும் நீரைக் கொண்டு உணவு தயாரிக்கின்றன. இந்த பச்சை நிறத்திற்கு என்ன பெயர்?',
    questionTe: 'మొక్కల ఆకులకు పచ్చని రంగునిచ్చి ఆహారం తయారుచేయడంలో సహాయపడే పదార్థం ఏది?',
    questionEn: 'Plants make their food using sunlight and water. What is the green pigment in leaves called?',
    options: [
      { textHi: 'हरित लवक (Chlorophyll)', textTa: 'பச்சையம் (Chlorophyll)', textTe: 'పత్రహరితం (Chlorophyll)', textEn: 'Chlorophyll', correct: true },
      { textHi: 'ऑक्सीजन (Oxygen)', textTa: 'ஆக்சிஜன் (Oxygen)', textTe: 'ఆక్సిజన్ (Oxygen)', textEn: 'Oxygen', correct: false },
      { textHi: 'मिट्टी (Soil)', textTa: 'மண் (Soil)', textTe: 'మట్టి (Soil)', textEn: 'Soil', correct: false },
      { textHi: 'मोम (Wax)', textTa: 'மெழுகு (Wax)', textTe: 'మైనం (Wax)', textEn: 'Wax', correct: false },
    ],
    explanationHi: 'शाबाश! क्लोरोफिल (हरित लवक) ही वह जादुई तत्व है जो सूरज की धूप को पकड़कर भोजन बनाता है।',
    explanationEn: 'Correct! Chlorophyll acts like solar solar-panels in the leaf, absorbing sunlight to prepare glucose.'
  },
  {
    id: 'q2',
    topic: 'Water Cycle',
    questionHi: 'तालाब का पानी जब धूप की गर्मी से भाप बनकर आसमान की ओर उड़ता है, तो इस प्रक्रिया को क्या कहते हैं?',
    questionTa: 'குளத்து நீர் சூரிய வெப்பத்தால் நீராவியாக மாறி மேலே பறப்பதை என்னவென்று அழைக்கிறோம்?',
    questionTe: 'చెరువు నీరు ఎండ వేడికి ఆవిరిగా మారి ఆకాశంలోకి వెళ్లే ప్రక్రియను ఏమంటారు?',
    questionEn: 'When pond water turns into warm invisible vapor and ascends to the sky, what is it called?',
    options: [
      { textHi: 'वाष्पीकरण (Evaporation)', textTa: 'ஆவியாதல் (Evaporation)', textTe: 'భాష్పీభవనం (Evaporation)', textEn: 'Evaporation', correct: true },
      { textHi: 'जमना (Freezing)', textTa: 'உறைதல் (Freezing)', textTe: 'ఘనీభవనం (Freezing)', textEn: 'Freezing', correct: false },
      { textHi: 'पिघलना (Melting)', textTa: 'உருகுதல் (Melting)', textTe: 'కరుగుట (Melting)', textEn: 'Melting', correct: false },
      { textHi: 'वर्षा (Rainfall)', textTa: 'மழைப்பொழிவு (Rainfall)', textTe: 'వర్షం (Rainfall)', correct: false, textEn: 'Rainfall' },
    ],
    explanationHi: 'बहुत बढ़िया! जैसे उबलती चाय की केतली से भाप निकलती है, वैसे ही धूप से पानी का वाष्पीकरण होता है।',
    explanationEn: 'Spot on! Just like steam rises from a hot kettle, sunlight causes natural evaporation.'
  }
];

export const TEACHER_LESSON_PLANS = [
  {
    id: 'lp-sound',
    topic: 'How Sound Travels (ध्वनि का संचरण)',
    subject: 'Science • Grade 5',
    duration: '40 Minutes',
    languagePair: 'English & Hindi',
    objectives: [
      'Understand that sound is created by vibrations',
      'Explain why sound needs a medium (solid, liquid, or gas) to travel',
      'Relate the concept to everyday Indian musical instruments like Dholak and Ghungroo'
    ],
    sections: [
      {
        title: '5-Minute Hook Activity (कक्षा की शुरुआत)',
        content: 'Ask every child to gently place their two fingers on their throat and hum a bhajan or favorite rhyme. Ask: "गले में कंपन महसूस हुआ?" Explain that humming vibrates vocal cords, creating sound waves.'
      },
      {
        title: 'Vernacular Metaphor & Story',
        content: 'ढोलक की थाप की कहानी: ढोलक के चमड़े पर जब हाथ पड़ता है, तो हवा में लहरें उठती हैं जैसे शांत तालाब में पत्थर फेंकने पर गोल-गोल तरंगें फैलती हैं।'
      },
      {
        title: 'Low-Cost Classroom Activity',
        content: 'DIY String Telephone: Two paper tea cups connected with a 5-meter cotton string. Students whisper from outside the door to experience sound traveling through solids faster than air.'
      },
      {
        title: 'Formative Assessment in Mother Tongue',
        content: '3 oral multiple-choice questions asked in student\'s regional dialect to verify concept grasp before textbook notation.'
      }
    ]
  }
];

export const CAPSTONE_SYSTEM_ARCHITECTURE = [
  {
    tier: 'Client Presentation Layer',
    tech: 'React 19 + Vite + Tailwind CSS',
    badge: 'Frontend',
    color: 'from-amber-500 to-orange-600',
    details: [
      'Responsive multilingual UI with native Indic scripts',
      'Interactive Story Narrator with Web Speech / Indic TTS audio playback',
      'Real-time Gamified Quiz engine with immediate vernacular feedback',
      'Teacher Lesson Studio with downloadable bilingual worksheets'
    ]
  },
  {
    tier: 'Application Server & Auth',
    tech: 'MERN Stack (Node.js & Express.js)',
    badge: 'Backend API',
    color: 'from-blue-600 to-indigo-700',
    details: [
      'RESTful endpoints for Student profiles, Classrooms & Teacher Toolkit',
      'Session authentication, learning progress tracking & quiz metrics',
      'Caching layer for generated vernacular lessons and audio metadata',
      'Proxy gateway interfacing between web client and Flask GenAI microservice'
    ]
  },
  {
    tier: 'Generative AI & Pedagogy Engine',
    tech: 'Flask + LangChain + Indic LLMs',
    badge: 'GenAI Engine',
    color: 'from-emerald-500 to-teal-700',
    details: [
      'LangChain LCEL pipelines for structured vernacular pedagogy',
      'Prompt templates enforcing cultural analogies (village, nature, festivals)',
      'Automated Quiz Generator using Few-Shot Bloom’s taxonomy prompts',
      'Integration with Bhashini / Whisper Indic Speech-to-Text and TTS models'
    ]
  },
  {
    tier: 'Database & Knowledge Store',
    tech: 'MongoDB Atlas + Vector Store',
    badge: 'Persistence',
    color: 'from-purple-600 to-violet-800',
    details: [
      'Document store for Curriculum Standards (NCERT / State Boards)',
      'Vector embeddings for regional cultural analogies and folktales',
      'Student assessment histories, weak-concept heatmaps & mastery ratings',
      'Teacher custom lesson plan repositories'
    ]
  }
];

export const IMPACT_METRICS = [
  { value: '22+', label: 'Official Indian Languages Supported', icon: 'Languages' },
  { value: '4.2x', label: 'Faster Concept Grasp via Mother Tongue', icon: 'Zap' },
  { value: '85%', label: 'Higher Engagement with Storytelling Mode', icon: 'Heart' },
  { value: '60 min', label: 'Teacher Prep Time Saved per Day', icon: 'Clock' },
];

export const YOUTUBE_RAG_SAMPLES = [
  {
    id: 'yt-neural',
    title: 'But what is a neural network? | Deep learning chapter 1',
    url: 'https://www.youtube.com/watch?v=aircAruvnKk',
    thumbnail: '🧠💻',
    duration: '19:13',
    channel: '3Blue1Brown',
    originalLang: 'English',
    summary: 'A visual exploration of artificial neural networks, layers, weights, biases, and handwritten digit recognition.',
    transcriptChunks: [
      { timestamp: '00:04', text: 'This is a 3. It is sloppily written and rendered at an extremely low resolution of 28x28 pixels.' },
      { timestamp: '00:55', text: 'The network starts with an input layer of 784 neurons, each representing the activation of one pixel.' },
      { timestamp: '02:10', text: 'Hidden layers combine weighted inputs with biases and pass them through activation functions to identify edges and loops.' },
      { timestamp: '04:30', text: 'The output layer has 10 neurons, where the brightest activation represents the recognized digit.' }
    ]
  },
  {
    id: 'yt-photosynthesis',
    title: 'How Plants Make Food - Photosynthesis Explained for Kids',
    url: 'https://www.youtube.com/watch?v=UPBMG5EYydo',
    thumbnail: '🌿☀️',
    duration: '06:20',
    channel: 'Khan Academy Kids & NCERT',
    originalLang: 'English',
    summary: 'A visual exploration of chloroplasts, solar energy absorption, stomata gas exchange, and glucose creation.',
    transcriptChunks: [
      { timestamp: '00:45', text: 'Plants have green leaves containing a substance called chlorophyll which catches sunlight.' },
      { timestamp: '02:15', text: 'Tiny microscopic pores called stomata on the underside of leaves take in carbon dioxide from the surrounding air.' },
      { timestamp: '04:10', text: 'Water taken up by deep roots combines with sunlight and carbon dioxide to create glucose food and fresh oxygen.' }
    ],
    sampleQuestions: [
      {
        qHi: 'पत्तियां सूरज की धूप को कैसे पकड़ती हैं?',
        qTa: 'இலைகள் சூரிய ஒளியை எவ்வாறு உறிஞ்சுகின்றன?',
        qTe: 'ఆకులు సూర్యరశ్మిని ఎలా గ్రహిస్తాయి?',
        qEn: 'How do green leaves capture sunlight according to the video?',
        timestamp: '00:45',
        answerHi: 'वीडियो के 00:45 पर बताया गया है कि पत्तियों में "क्लोरोफिल" (हरित लवक) नाम का एक हरा पदार्थ होता है, जो सूरज की धूप को पकड़ता है। यह पौधे की रसोई के चूल्हे की तरह ऊर्जा इकट्ठा करता है।',
        answerTa: 'வீடியோவில் 00:45 வினாடியில், இலைகளில் "பச்சையம்" (Chlorophyll) என்ற பொருள் உள்ளது, இது சூரிய ஒளியை எளிதாகப் பிடித்து வைத்துக்கொள்கிறது என்று விளக்கப்பட்டுள்ளது.',
        answerTe: 'వీడియోలోని 00:45 వద్ద, ఆకులలో "పత్రహరితం" (క్లోరోఫిల్) అనే ఆకుపచ్చని పదార్థం ఎండను పీల్చుకుంటుందని వివరించబడింది.',
        answerEn: 'At timestamp 00:45, the video explains that chlorophyll acts like tiny solar catchers inside leaves that trap photon energy.',
        keyTerms: ['Chlorophyll (हरित लवक)', 'Stomata (पत्ती के छिद्र)', 'Glucose (पौधे का भोजन)']
      },
      {
        qHi: 'पौधे सांस कैसे लेते हैं और हवा से क्या लेते हैं?',
        qTa: 'தாவரங்கள் காற்றிலிருந்து எதனை சுவாசிக்கின்றன?',
        qTe: 'మొక్కలు గాలి నుండి ఏమి తీసుకుంటాయి?',
        qEn: 'What do plants absorb from the air and through what parts?',
        timestamp: '02:15',
        answerHi: 'वीडियो के 02:15 के अनुसार, पत्तियों के नीचे "स्टोमेटा" (सूक्ष्म छिद्र) होते हैं जो हवा से कार्बन डाइऑक्साइड अंदर लेते हैं।',
        answerTa: 'வீடியோவில் 02:15 நேரக்குறிப்பில், இலைகளின் அடியில் இருக்கும் "ஸ்டோமேட்டா" என்ற நுண்ணிய துளைகள் மூலம் கார்பன் டை ஆக்சைடை உறிஞ்சுகின்றன.',
        answerTe: 'వీడియోలోని 02:15 వద్ద, ఆకుల కింద ఉండే "స్టోమాటా" అనే రంధ్రాల ద్వారా కార్బన్ డయాక్సైడ్ గ్రహించబడుతుంది.',
        answerEn: 'At timestamp 02:15, stomata are highlighted as microscopic pores taking in ambient CO2.',
        keyTerms: ['Stomata (सूक्ष्म छिद्र)', 'Carbon Dioxide (कार्बन डाइऑक्साइड)']
      }
    ]
  },
  {
    id: 'yt-gravity',
    title: 'Gravity & Free Fall: Why What Goes Up Must Come Down',
    url: 'https://www.youtube.com/watch?v=EwY6p-r_hyU',
    thumbnail: '🍎🌍',
    duration: '05:45',
    channel: 'National Geographic Education',
    originalLang: 'English',
    summary: 'Explains Sir Isaac Newton’s apple observation, earth’s mass attraction, and why astronauts float in orbit.',
    transcriptChunks: [
      { timestamp: '01:10', text: 'Newton wondered why an apple dropped straight to the ground rather than sideways or upward into the sky.' },
      { timestamp: '02:40', text: 'Earth is gigantic and heavy, so its gravitational field pulls every nearby object towards its core.' },
      { timestamp: '04:30', text: 'Weight is simply the measure of how hard gravity pulls down on your body.' }
    ],
    sampleQuestions: [
      {
        qHi: 'सेब आसमान में क्यों नहीं उड़ गया, नीचे ही क्यों गिरा?',
        qTa: 'ஆப்பிள் ஏன் வானத்திற்குப் போகாமல் தரையில் விழுந்தது?',
        qTe: 'ఆపిల్ పండు పైకి ఎగరకుండా కిందకే ఎందుకు పడింది?',
        qEn: 'Why did the apple fall straight down instead of floating up?',
        timestamp: '01:10',
        answerHi: '01:10 टाइमस्टैम्प पर न्यूटन के अवलोकन का जिक्र है: धरती का द्रव्यमान बहुत विशाल है, इसलिए उसका गुरुत्वाकर्षण खिंचाव सेब को सीधे अपने केंद्र की ओर नीचे खींच लेता है।',
        answerTa: 'நேரக்குறிப்பு 01:10 இல், பூமி மிகப்பெரிய நிறையைக் கொண்டுள்ளதால், அதன் ஈர்ப்பு விசை ஆப்பிளை நேராக மையத்தை நோக்கி இழுக்கிறது.',
        answerTe: 'టైమ్‌స్టాంప్ 01:10 వద్ద, భూమి యొక్క గురుత్వాకర్షణ శక్తి వస్తువులను తన కేంద్రం వైపు లాగుతుందని వివరించబడింది.',
        answerEn: 'At 01:10, Newton observes that Earth’s massive gravitational field pulls all masses towards its center.',
        keyTerms: ['Gravity (गुरुत्वाकर्षण)', 'Center of Earth (पृथ्वी का केंद्र)']
      }
    ]
  }
];
