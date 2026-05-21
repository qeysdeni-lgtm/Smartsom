import { AITool, Course, NewsArticle, Freelancer, Discussion, JobListing } from "./types";

export const INITIAL_TOOLS: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT (OpenAI)",
    description: "Advanced conversational assistant for writing, translating, and deep research.",
    descriptionSo: "Caawiyaha ugu caansan aduunka ee qoraalka, tarjumaada, iyo cilmi baarista.",
    category: "chat",
    rating: 4.9,
    isFree: true,
    link: "https://chatgpt.com",
    badge: "Popular"
  },
  {
    id: "gemini",
    name: "Google Gemini",
    description: "Multimodal AI capable of processing text, code, audio, and images effortlessly.",
    descriptionSo: "Aaladda awoodda badan ee Google oo fahamta qoraalka, codka, sawirka, iyo code-ka.",
    category: "chat",
    rating: 4.8,
    isFree: true,
    link: "https://gemini.google.com",
    badge: "High Trending"
  },
  {
    id: "claude",
    name: "Claude (Anthropic)",
    description: "Exceptional capabilities in programming, logical reasoning, and long document summaries.",
    descriptionSo: "Aad ugu fiican barnaamijyada (coding), caqliga qorista, iyo soo koobista buugaagta.",
    category: "chat",
    rating: 4.9,
    isFree: true,
    link: "https://claude.ai",
    badge: "Essential"
  },
  {
    id: "capcut",
    name: "CapCut AI",
    description: "Full-scale mobile and web editing featuring automatic speech-to-text, overlays, and AI tools.",
    descriptionSo: "Aalad fudud oo lagu sifeeyo laguna qurxiyo fiidiyowyada TikTok iyo Shorts adoo adeegsanaya AI.",
    category: "video",
    rating: 4.7,
    isFree: true,
    link: "https://capcut.com",
    badge: "Somali-Friendly"
  },
  {
    id: "leonardo",
    name: "Leonardo AI",
    description: "Stunning visual canvas for generating stylized characters, cinematic views, and game assets.",
    descriptionSo: "Goob qurux badan oo lagu abuuro sawiro dabiici ah, jilayaal 3D ah, iyo farshaxan.",
    category: "image",
    rating: 4.8,
    isFree: true,
    link: "https://leonardo.ai",
    badge: "Popular"
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs Voice",
    description: "State-of-the-art voice generation with high emotional depth, speech synthesis, and voice cloning.",
    descriptionSo: "Aaladda ugu horumarsan dhanka soo saarida codadka dabiiciga ah iyo u beddaalka qoraal-ilaa-cod.",
    category: "voice",
    rating: 4.9,
    isFree: false,
    link: "https://elevenlabs.io",
    badge: "High Trending"
  },
  {
    id: "midjourney",
    name: "Midjourney",
    description: "Cinematic, rich textures and high-fidelity artwork generation directly generated via Discord.",
    descriptionSo: "Fanaanka ugu awoodda badan ee samaynta sawiro aad u tayo sarreeya oo indho-sarcaad ah.",
    category: "image",
    rating: 4.9,
    isFree: false,
    link: "https://midjourney.com",
    badge: "Essential"
  },
  {
    id: "heygen",
    name: "HeyGen",
    description: "Create AI-powered video spokespersons and photorealistic avatars with lip-synced voiceovers.",
    descriptionSo: "U samee qof dhab ah oo ku hadlaya fiidiyowgaaga adoo adeegsanaya qoraal kaliya.",
    category: "video",
    rating: 4.6,
    isFree: false,
    link: "https://heygen.com",
    badge: "Popular"
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    description: "The gold standard code companion that autocompletes whole functions, tests, and frameworks.",
    descriptionSo: "Kan ku caawiya barnaamijyada oo u qora functions-ka iyo luuqadaha software-ka si degdeg ah.",
    category: "coding",
    rating: 4.8,
    isFree: false,
    link: "https://github.com/features/copilot",
    badge: "Essential"
  },
  {
    id: "veed",
    name: "VEED.IO",
    description: "Online suite that burns multi-language subtitles, removes background noise, and formats aspect ratios.",
    descriptionSo: "Tifaftiraha fiidiyowyada ee internetka, wax ku darsada subtitles, ka qaada buuqa codka.",
    category: "video",
    rating: 4.5,
    isFree: true,
    link: "https://veed.io",
    badge: "Free Access"
  },
  {
    id: "canva",
    name: "Canva Magic Studio",
    description: "Drag-and-drop templates boosted with generative background fills, text-to-image, and layout magic.",
    descriptionSo: "Websaydhka ugu fudud ee naqshadeynta boosarka, sawirada baraha bulshada, iyo waraaqaha.",
    category: "image",
    rating: 4.8,
    isFree: true,
    link: "https://canva.com",
    badge: "Somali-Friendly"
  },
  {
    id: "murf",
    name: "Murf AI",
    description: "High quality professional voice talent directory powered by text, ideal for digital ads and lessons.",
    descriptionSo: "Ku bedel qoraal kasta codad xirfad leh oo dumar iyo rag ah oo ku habboon xayaysiisyada.",
    category: "voice",
    rating: 4.6,
    isFree: true,
    link: "https://murf.ai",
    badge: "Free Access"
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: "html-css-basics",
    title: "Web Development Foundations (HTML & CSS)",
    description: "Learn the pillars of the internet. Build, style, and host your first professional static webpage from scratch.",
    descriptionSo: "Baro aasaaska shabakada internetka. U dhis oo u naqshadee websaydhkaagii ugu horreeyay si xirfadaysan.",
    category: "coding",
    level: "Beginner",
    instructor: "Eng. Mohamed Muhammad Abdi",
    duration: "4 Hours (10 Lessons)",
    lessons: [
      { id: "html-1", title: "Hordhaca Internetka iyo shabakadaha (Web Introduction)", duration: "12:40" },
      { id: "html-2", title: "Dejinta deegaanka shaqada: VS Code iyo Extensions", duration: "18:15" },
      { id: "html-3", title: "Aasaaska HTML Elements, tags, iyo doorka Head & Body", duration: "25:30" },
      { id: "html-4", title: "Samaynta Forms, Badhamada, iyo Inputs si dhab ah", duration: "22:10" },
      { id: "css-1", title: "Hordhaca CSS selectors, colors, iyo layout margin", duration: "20:00" },
      { id: "css-2", title: "Barashada Flexbox: Sida loo habeeyo sanduuqyada", duration: "30:45" },
      { id: "css-3", title: "Sida loo sameeyo websaydh responsive ah (Mobile support)", duration: "28:15" },
      { id: "css-4", title: "Coding project: Dhisidda Profile ama Resume shakhsi ah", duration: "45:00" },
      { id: "host-1", title: "Host-gareynta websaydhkaaga adoo isticmaalaya Netlify", duration: "15:20" },
      { id: "html-cert", title: "Imtixaanka koorsada iyo Sidee loo dalbadaa shahaadada", duration: "10:00" }
    ]
  },
  {
    id: "ai-prompt-engineering",
    title: "AI Prompt Engineering Mastery",
    description: "Unlock the real capabilities of LLMs like Claude, Gemini, and ChatGPT. Master structured prompting, chains, and agents.",
    descriptionSo: "Baro farsamada dhabta ah ee lagula hadlo mashiinada AI si aad u hesho natiijooyin aad u saxan.",
    category: "ai",
    level: "Beginner",
    instructor: "SMARSOM AI Labs team (guided by M.M. Abdi)",
    duration: "2.5 Hours (6 Lessons)",
    lessons: [
      { id: "prompt-1", title: "Maxay tahay barashada Prompt Engineering?", duration: "15:40" },
      { id: "prompt-2", title: "Nidaamka System Instructions iyo Role play weyn", duration: "20:10" },
      { id: "prompt-3", title: "Farsamooyinka Few-shot iyo Zero-shot prompting", duration: "25:15" },
      { id: "prompt-4", title: "Sida looga fogaado been-abuurka mashiinada (Hallucinations)", duration: "18:40" },
      { id: "prompt-5", title: "AI agents iyo nidaamka visual building", duration: "22:50" },
      { id: "prompt-cert", title: "Mashruuca Qalin-jabinta AI Academy", duration: "12:00" }
    ]
  },
  {
    id: "js-frameworks",
    title: "JavaScript Basics & Dynamic React Visuals",
    description: "Add interactivity to your creations. Learn JS loops, fetch APIs, and build reactive dashboards using React and Vite.",
    descriptionSo: "Kordhi awoodda websaydhadaada. Baro JS variable-ada, functions, iyo dhisidda dynamic interfaces.",
    category: "coding",
    level: "Intermediate",
    instructor: "Eng. Mohamed Muhammad Abdi",
    duration: "6 Hours (8 Lessons)",
    lessons: [
      { id: "js-1", title: "Variables, Array, iyo Objects ku jira JavaScript", duration: "22:15" },
      { id: "js-2", title: "Loops iyo Functions: Sida looga fogaado koodh dheer", duration: "28:40" },
      { id: "js-3", title: "Fahamka DOM Manipulation iyo dhageysiga Riixista", duration: "32:10" },
      { id: "js-4", title: "Waa maxay React? Sida loo bilaabo Vite Project", duration: "40:00" },
      { id: "js-5", title: "Barashada State (useState) iyo dynamic UI updates", duration: "45:30" },
      { id: "js-6", title: "Ku xiridda API-yada dhabta ah (Fetch Data server)", duration: "35:15" },
      { id: "js-7", title: "Dhisidda Todo list iyo dynamic search filtration", duration: "50:00" },
      { id: "js-cert", title: "Full project verification iyo shahaadada React", duration: "15:00" }
    ]
  },
  {
    id: "video-production-editing",
    title: "Viral Video Creation & Spoken AI Narration",
    description: "The complete guide to producing professional TikToks, YouTube shorts, and ads. Edit with CapCut and simulate native AI voiceovers.",
    descriptionSo: "Casharada abuurista fiidiyowyada viral-ka ee dadku xiiseeyaan adoo adeegsanaya CapCut iyo ElevenLabs.",
    category: "editing",
    level: "Beginner",
    instructor: "SMARSOM Video Lead Team",
    duration: "3 Hours (5 Lessons)",
    lessons: [
      { id: "vid-1", title: "Nidaamka fahamka dareemayasha muuqalka TikTok iyo Reels", duration: "18:20" },
      { id: "vid-2", title: "Tifaftirka aasaasiga ee CapCut (Kormeerka Timeline)", duration: "25:40" },
      { id: "vid-3", title: "Generative subtitles iyo subtitles transitions degdeg ah", duration: "22:10" },
      { id: "vid-4", title: "Dejinta sound effects iyo beddelaada codka dabiiciga ee AI", duration: "30:15" },
      { id: "vid-cert", title: "Daabacaada fiidiyowgaaga koowaad ee daawadayaal dhab ah", duration: "15:00" }
    ]
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: "somali-digital-revolution",
    title: "Somalia's Digital Frontier: How AI and Mobile Ingress are Altering Local Businesses",
    titleSo: "Kacaanka Dijitaalka ah ee Soomaaliya: Sida AI iyo Internetka Mobile-ada u bedelayaan ganacsiyada",
    category: "Tech Innovation",
    readTime: "5 min read",
    author: "SMARSOM Editorial Board",
    date: "May 20, 2026",
    summary: "A deep dive into how youth-led tech initiatives and direct WhatsApp digital systems are connecting Somali programmers to global clients.",
    summarySo: "Daraasad ku saabsan sida dhalinyarada aqoonta u leh farsamada iyo WhatsApp ehelka loogu dhisayo ay u keenayso dakhli caalami ah dhalinyarada Soomaaliyeed.",
    content: "Mogadishu is experiencing a rapid tech boom. Enabled by high-speed fiber internet and extreme mobile connectivity, local developers are building digital startups. Utilizing free tools and prompt engineering, young people are delivering logos, full web applications, and video editing to global users from their homes. Lead guides like Eng. Mohamed Muhammad Abdi argue that the next decade belongs to virtual workspaces where location doesn't limit success."
  },
  {
    // New entry about Mohamed
    id: "about-mohamed-muhammad-leader",
    title: "Spotlight: Eng. Mohamed Muhammad Abdi's Dedicated Tech Mentorship in Mogadishu",
    titleSo: "Diradiraade: Doorka Eng. Mohamed Muhammad Abdi ee Barbaarinta Dhalinyarada Farsamada",
    category: "Mentorship",
    readTime: "4 min read",
    author: "TechSomali Reporter",
    date: "May 18, 2026",
    summary: "Discovering the mind behind the support structure helping hundreds of Somali students break into programming, freelancing, and digital business systems.",
    summarySo: "Baro taariikhda iyo dadaalka koorsada bilaash ah ee Eng. Mohamed ku barayo boqolaal arday oo Soomaaliyeed si ay dakhli uga abuuraan guryahooda.",
    content: "With over 5 years of coding experience and full-stack software expertise, Eng. Mohamed Muhammad Abdi has dedicated his career to empowering Somali students. By establishing direct support channels (reachable at +252710618182), he coordinates learning camps and reviews student software projects daily. His goal is simple: to make Somalia a premium tech hub in East Africa through quality education and direct freelance opportunities."
  },
  {
    id: "gemini-flash-update",
    title: "Gemini 3.5 Flash Model: Bringing Intelligent Automation down to Lightweight Apps",
    titleSo: "Qaabka cusub ee Gemini 3.5 Flash: Keenitaanka AI-ga fudud shabakadaha yaryar",
    category: "AI News",
    readTime: "3 min read",
    author: "Geek Tech Blog",
    date: "May 15, 2026",
    summary: "Google's latest lightweight models are offering exceptional speeds for JSON structures and multi-modal voice processing, fully integrated into SMARSOM.",
    summarySo: "Google wuxuu soo saaray qaab aad u dheereeya oo fahmaya baahiyaha barnaamijyada, kuwaas oo hadda lagu dhex dhisay interface-ka rasmiga ah ee SMARSOM.",
    content: "The release of Gemini 3.5 Flash has fundamentally altered full-stack application development. With speeds up to 3 times faster and reduced cost parameters, developers can handle complex tasks such as auto-captioning, image parsing, and structured JSON visual storyboard generation on simple web servers easily."
  }
];

export const INITIAL_FREELANCERS: Freelancer[] = [
  {
    id: "f-1",
    name: "Ayanle Osman",
    title: "Full-Stack Web Architect",
    rating: 4.9,
    completedJobs: 42,
    rate: "$25/hr",
    skills: ["HTML/CSS", "React.js", "Node.js", "AI Integrations", "TypeScript"],
    avatarColor: "bg-blue-600",
    isFeatured: true,
    contact: "+252710618182"
  },
  {
    id: "f-2",
    name: "Hafsa Ahmed",
    title: "Premium 3D Designer & Brand Designer",
    rating: 4.8,
    completedJobs: 29,
    rate: "$20/hr",
    skills: ["Logo Design", "Canva Magic Studio", "Leonardo AI", "CapCut Editor"],
    avatarColor: "bg-purple-600",
    isFeatured: true,
    contact: "+252710618182"
  },
  {
    id: "f-3",
    name: "Abdirahman Yusuf",
    title: "Viral Video Producer & Animator",
    rating: 5.0,
    completedJobs: 56,
    rate: "$30/hr",
    skills: ["CapCut Premium", "TikTok Video Production", "AI Voiceovers", "ElevenLabs"],
    avatarColor: "bg-emerald-600",
    isFeatured: false,
    contact: "+252710618182"
  }
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: "j-1",
    title: "Build Responsive E-Commerce for Somali Handcrafted Goods",
    budget: "$400",
    level: "Intermediate",
    category: "Web Development",
    description: "Looking for an expert programmer who can write clean HTML/CSS and React to frame a dynamic store. Payment will be released quickly via secure digital wallet.",
    duration: "2 Weeks",
    applicantCount: 7,
    datePosted: "Today"
  },
  {
    id: "j-2",
    title: "TikTok Brand Video Editor using Custom Narrative Audio",
    budget: "$150",
    level: "Beginner",
    category: "Video Editing",
    description: "We need 5 high-impact viral clips generated using AI voice narration, smooth transitions, subtitles, and standard 9:16 layout formatting for a local tech startup.",
    duration: "5 Days",
    applicantCount: 14,
    datePosted: "Yesterday"
  }
];

export const INITIAL_DISCUSSIONS: Discussion[] = [
  {
    id: "d-1",
    title: "Maxay tahay luuqadda ugu fiican ee loo barto sanadkan 2026?",
    body: "Ku soo dhowada hadalka dhalinyarada! Anigu waxaan doonayaa inaan bilaabo barashada code-ka. Ma HTML & CSS ayaa ugu habboon mise Javascript oo hadda aad loo xiiseeyo? Maxaad igula talin lahaayeen?",
    author: "Zakaria Warsame",
    date: "May 21, 2026",
    votes: 18,
    category: "Questions",
    replies: [
      {
        author: "Mohamed Muhammad Abdi",
        body: "Ku soo dhowow Zakaria! Taladaydu mar walba waa inaad marka hore ku bilowdo aasaaska oo ah HTML & CSS si aad u fahamto sida sanduuqyada iyo layout-ku u dhisan yihiin. Ka dib waxaad u gudbi kartaa Javascript si aad static web-kaaga uga dhigto dynamic. Ku biir koorsada aasaaska HTML ku leh dashboard-ka Academy, bilaash weeye!",
        date: "May 21, 2026"
      },
      {
        author: "Hafsa Ahmed",
        body: "Haa, aasaaska ayaa aad muhiim u ah! Marka aad HTML barato wax kasta oo kale sida React ama Tailwind waxay kugu noqonayaan carruur-ciyaar.",
        date: "May 21, 2026"
      }
    ]
  },
  {
    id: "d-2",
    title: "Ultimate ElevenLabs Prompt for Somali Accent (Share)",
    body: "After testing multiple parameters, here is the exact English voice settings we used for smooth Somali pacing translation scripts: Use voice name 'Puck' with Stability set to 45%, Clarity to 80%, Style Exaggeration to 15%. This yields highly native feel when reciting Somali technical guides in dual languages!",
    author: "Ayanle Osman",
    date: "May 19, 2026",
    votes: 24,
    category: "Prompts",
    replies: [
      {
        author: "TechSomali Expert",
        body: "Splendid settings! I tried it with the voice name Kore and the output was outstanding.",
        date: "May 20, 2026"
      }
    ]
  }
];
