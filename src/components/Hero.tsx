import React, { useState } from "react";
import { 
  Compass, BookOpen, Sparkles, Star, ChevronRight, HelpCircle, 
  MessageCircle, Phone, Smartphone, GraduationCap, Video, Image, 
  Terminal, Languages, Globe, Play, Heart, Users, MessageSquare 
} from "lucide-react";
import { AITool } from "../types";
import { INITIAL_TOOLS } from "../data";

interface HeroProps {
  onExploreTools: (categoryFilter?: string) => void;
  onStartLearning: () => void;
  onOpenMohamed: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function Hero({
  onExploreTools,
  onStartLearning,
  onOpenMohamed,
  favorites,
  onToggleFavorite,
}: HeroProps) {
  // Chat assistant state
  const [userPrompt, setUserPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: string; content: string }>>([
    { role: "assistant", content: "Ku soo dhowow SMARSOM AI! Sida aan kuu caawin karaa maanta? I weydii wax ku saabsan aaladaha AI-ga, barashada coding-ka, ama sidee ula xiriiri kartaa Eng. Mohamed." }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  // Take trending tools for display
  const trendingTools = INITIAL_TOOLS.slice(0, 4);

  const categories = [
    { id: "video", label: "Video AI Tools", labelSo: "Muuqaal Abuur", count: 3, icon: <Video className="w-5 h-5 text-blue-400" />, desc: "CapCut, HeyGen, VEED.IO" },
    { id: "image", label: "Image AI Tools", labelSo: "Sawir Sameeyayaal", count: 3, icon: <Image className="w-5 h-5 text-purple-400" />, desc: "Leonardo AI, Midjourney, Canva" },
    { id: "chat", label: "Chat AI Bots", labelSo: "Aaladaha Wada-hadalka", count: 3, icon: <MessageSquare className="w-5 h-5 text-emerald-400" />, desc: "ChatGPT, Claude, Gemini" },
    { id: "coding", label: "Coding AI Assist", labelSo: "Barmaamij-qorayaasha", count: 1, icon: <Terminal className="w-5 h-5 text-blue-500" />, desc: "GitHub Copilot, Replit AI" },
    { id: "voice", label: "Voice AI Speech", labelSo: "Cod-soo-saarayaal", count: 2, icon: <Languages className="w-5 h-5 text-indigo-400" />, desc: "ElevenLabs, Murf AI" },
    { id: "resources", label: "Free Resources", labelSo: "Agab Bilaash Ah", count: 2, icon: <Compass className="w-5 h-5 text-amber-500" />, desc: "Ebooks, Prompt guidelines" },
  ];

  const whyChooseUs = [
    { title: "Somali Language Support", desc: "Tutorials, lessons, and prompts translated specifically in rich conversational Somali.", icon: <Languages className="w-6 h-6 text-blue-400" /> },
    { title: "Beginner Friendly", desc: "No prior technical or coding experience is required. Step-by-step guides hold your hand.", icon: <Smartphone className="w-6 h-6 text-purple-400" /> },
    { title: "Free Learning Track", desc: "Get full-featured core curriculum coding lessons and certificates without paying fees.", icon: <GraduationCap className="w-6 h-6 text-emerald-400" /> },
    { title: "Latest AI Updates", desc: "Discover newly launched AI models and prompt techniques tested for internet speeds.", icon: <Sparkles className="w-6 h-6 text-indigo-400" /> },
  ];

  // Send message to our actual server-side Gemini chat API
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim() || chatLoading) return;

    const currentPrompt = userPrompt;
    setUserPrompt("");
    const newHistory = [...chatHistory, { role: "user", content: currentPrompt }];
    setChatHistory(newHistory);
    setChatLoading(true);

    try {
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory,
          userMessage: currentPrompt,
        }),
      });

      const data = await res.json();
      if (res.ok && data.text) {
        setChatHistory((prev) => [...prev, { role: "assistant", content: data.text }]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          { role: "assistant", content: "Waan ka xumahay, cilad yar ayaa dhacday intii aan la xiriirayey mashiinka. Fadlan mar kale isku day!" }
        ]);
      }
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        { role: "assistant", content: "Mashiinka caawiyaha waa offline hadda. Waxaad la xiriiri kartaa Eng. Mohamed oo kuu jooga direct support!" }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Habari Eng. Mohamed, Waxaan ku arkay SMARSOM Platform waxaana rabaa talo iyo hagis.");
    window.open(`https://wa.me/252710618182?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative overflow-hidden" id="homepage-root">
      
      {/* Background visual graphics */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-100px] left-[10%] w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[100px] animate-glow-pulse"></div>
        <div className="absolute top-[150px] right-[10%] w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[120px] animate-glow-pulse" style={{ animationDelay: "2s" }}></div>
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24" id="hero-heading-block">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-950/50 to-purple-950/50 border border-blue-900/30 px-3 py-1 rounded-full text-[11px] text-blue-300 font-mono font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span>Hadda ku dhex tijaabi AI-ga oo af-Somali ku hadlaya</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[1.1] mb-6">
            The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Somali AI</span> Starts Here.
          </h1>

          <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed mb-10">
            Discover modern and free AI tools, compose cinematic video scripts, master full-stack programming, and shape your tech future with SMARSOM.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            
            <button
              onClick={() => onExploreTools()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 active:scale-[0.98] text-white px-8 py-4 rounded-2xl text-sm font-semibold transition-all shadow-lg shadow-blue-500/10 cursor-pointer"
              id="hero-explore-tools-btn"
            >
              <Compass className="w-4.5 h-4.5" />
              <span>Explore AI Tools Directory</span>
            </button>

            <button
              onClick={onStartLearning}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-[#181818] border border-gray-800 text-gray-200 px-8 py-4 rounded-2xl text-sm font-semibold transition-all cursor-pointer"
              id="hero-start-learning-btn"
            >
              <BookOpen className="w-4.5 h-4.5" />
              <span>Start Free Courses</span>
            </button>

          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-500 font-mono">
            <span>✓ No CC required</span>
            <span>✓ Somali & English Lessons</span>
            <span>✓ Virtual Certificates</span>
          </div>
        </div>

        {/* FEATURED CATEGORIES SECTION */}
        <div className="mb-20 sm:mb-28" id="featured-categories-section">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Featured AI Portals</h2>
              <p className="text-xs text-gray-400 mt-1">Guji mid ka mid ah si aad u aragto tools-ka ku habboon</p>
            </div>
            <button 
              onClick={() => onExploreTools()}
              className="text-xs text-blue-400 font-mono flex items-center gap-1 hover:text-blue-300 transition-colors mt-2 md:mt-0"
            >
              <span>View Directory Portal →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onExploreTools(cat.id)}
                className="group relative bg-[#111] hover:bg-[#151515] border border-gray-900 rounded-2xl p-5 cursor-pointer transition-all hover:border-blue-900/30"
              >
                <div className="mb-4 bg-[#181818] w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-sm font-semibold text-white tracking-tight">{cat.label}</h3>
                <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{cat.labelSo}</p>
                <p className="text-[10px] text-gray-500 mt-3">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TWO COLUMN GRID: TRENDING TOOLS & INTERACTIVE SOMALI AI ASSISTANT */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-24">
          
          {/* Trending Tools Column (3/5 width) */}
          <div className="lg:col-span-3 bg-[#111]/40 border border-gray-900 rounded-2xl p-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500" />
                  <span>Trending AI Tools</span>
                </h2>
                <p className="text-xs text-[#777]">The most popular AI algorithms tested by Somali creators</p>
              </div>
              <span className="text-[10px] font-mono bg-blue-950/50 text-blue-400 px-2.5 py-1 rounded-full border border-blue-900/30">Active</span>
            </div>

            <div className="space-y-4">
              {trendingTools.map((tool) => (
                <div 
                  key={tool.id} 
                  className="bg-[#111] hover:bg-[#151515] border border-gray-900/80 rounded-xl p-4 flex items-center gap-4 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-950/40 to-purple-950/40 flex items-center justify-center text-xs font-bold text-white border border-gray-800">
                    {tool.name.substring(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white truncate">{tool.name}</h4>
                      <span className="text-[9px] bg-blue-950 text-blue-300 font-mono px-1.5 py-0.5 rounded">
                        {tool.isFree ? "Free" : "Paid"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 truncate mt-1">{tool.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleFavorite(tool.id)}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        favorites.includes(tool.id) 
                          ? "bg-purple-950/50 border-purple-800 text-purple-400" 
                          : "bg-transparent border-gray-800 text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs text-blue-400 hover:text-blue-300 transition-colors font-semibold"
                    >
                      <span>Visit</span>
                      <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Interactive Somali AI Assistant Engine (2/5 width) */}
          <div className="lg:col-span-2 bg-[#111]/40 border border-purple-950/30 rounded-2xl p-6 flex flex-col h-[380px]">
            
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <h2 className="text-sm font-display font-bold text-white">SMARSOM Somali AI System (Turban Box)</h2>
            </div>

            {/* Chat Box contents */}
            <div className="flex-1 overflow-y-auto mb-4 space-y-3 pr-1 text-xs" id="interactive-hero-chatbot">
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`max-w-[85%] rounded-xl p-3 leading-relaxed ${
                    msg.role === "user" 
                      ? "ml-auto bg-blue-600 text-white font-medium" 
                      : "bg-[#181818]/90 text-gray-300 border border-gray-900"
                  }`}
                >
                  <p>{msg.content}</p>
                </div>
              ))}
              
              {chatLoading && (
                <div className="bg-[#181818] text-gray-400 max-w-[85%] rounded-xl p-3 border border-gray-900 inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                  <span className="font-mono text-[10px]">AI-ga ayaa jawaabaya...</span>
                </div>
              )}
            </div>

            {/* Prompt input Form */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                disabled={chatLoading}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Weydii su'aal... (e.g. Sida loo barto HTML)"
                className="flex-1 bg-[#151515] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 px-4 rounded-xl text-white font-semibold flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
              >
                <span>Send</span>
              </button>
            </form>

          </div>

        </div>

        {/* DEDICATION BLOCK: LEADERSHIP & DIRECT SUPPORT CARD (Mohamed Muhammad Abdi) */}
        <div className="relative bg-[#111] border border-blue-950 rounded-3xl overflow-hidden p-6 sm:p-8 mb-24" id="home-mohamed-block">
          
          {/* Subtle neon accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl -z-0"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center justify-between text-center md:text-left">
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              {/* Profile display circle */}
              <div className="relative">
                <div className="w-22 h-22 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-[2.5px] shadow-lg shadow-blue-500/20">
                  <div className="w-full h-full bg-[#121212] rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      MA
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1 border-3 border-[#111]">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <h3 className="text-xl font-display font-bold text-white">Eng. Mohamed Muhammad Abdi</h3>
                  <span className="bg-blue-900/30 text-blue-300 text-[10px] px-2 py-0.5 rounded-full border border-blue-800/40">Verified Leader</span>
                </div>
                <p className="text-xs text-blue-400 mt-1 font-medium">Platform Founder & Technical Instructor</p>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl mt-3">
                  Wuxuu u taagan yahay caawinta dhalinyarada Soomaaliyeed ee baranaya tiknoolajiyada. 
                  Haddii aad qabto su'aalo ama u baahan tahay website builder, koorsooyin gaar ah ama taageero shakhsi:
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full md:w-auto shrink-0">
              <button
                onClick={onOpenMohamed}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#181818] border border-gray-800 text-gray-200 px-5 py-3 rounded-xl text-xs font-semibold cursor-pointer"
              >
                <span>Read Full Biography</span>
              </button>
              
              <button
                onClick={handleWhatsApp}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:brightness-110 text-white px-5 py-3 rounded-xl text-xs font-semibold shadow-lg shadow-emerald-950/20 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Contact +252710618182</span>
              </button>
            </div>

          </div>
        </div>

        {/* WHY CHOOSE SMARSOM */}
        <div className="mb-24" id="why-choose-us-section">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Why Choose SMARSOM?</h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-2">Dhisidda jiilbixiyasha barnaamijyada mustaqbalka ee Soomaaliya</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((feature, idx) => (
              <div key={idx} className="bg-[#111] border border-gray-900 rounded-2xl p-5 hover:border-gray-800 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#161616] flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-sm">{feature.title}</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="mb-24" id="testimonials-block">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl font-display font-bold text-white">Voices from our Community</h2>
            <p className="text-xs text-gray-400 mt-1">Sida dhalinyarada kale ugu barteen coding-ka iyo AI gudaha SMARSOM</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111] border border-gray-900 p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 mb-3 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-xs text-gray-300 italic">
                "SMARSOM wuxuu ii sahlay inaan zero ka bilaabo, maanta waxaan u sameeyaa fiidiyowyo YouTube Shorts shirkado caalami ah. Barashada code-ka HTML/CSS wax dhib ah kuma yeelan afkayga hooyo!"
              </p>
              <p className="text-xs text-blue-400 mt-4 font-mono font-medium">- Zakaria Warsame, Garowe</p>
            </div>

            <div className="bg-[#111] border border-gray-900 p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 mb-3 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-xs text-gray-300 italic">
                "Direct support-ka Eng. Mohamed waa muhiimad weyn! Markaan u baahnaado code check-up, kaliya waxaan kula xiiriiraa WhatsApp wuxuuna igala hagaa isla markiiba. Academy-ga waa lacag la'aan!"
              </p>
              <p className="text-xs text-blue-400 mt-4 font-mono font-medium">- Yahya Cali, Mogadishu</p>
            </div>

            <div className="bg-[#111] border border-gray-900 p-5 rounded-2xl">
              <div className="flex items-center gap-1.5 mb-3 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-xs text-gray-300 italic">
                "Daqiiqado gudahood ayaan ku abuuray script-ka TikTok ee fiidiyowga cusub ee shirkaddayada xataa anoo isticmaalaya Turban Video Studio-ga. Waa platform gabi ahaanba mustaqbalka ah."
              </p>
              <p className="text-xs text-blue-400 mt-4 font-mono font-medium">- Hafsa Ahmed, Hargeisa</p>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="border-t border-gray-900 bg-[#080808] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div>
            <span className="text-lg font-display font-bold text-white">SMARSOM GLOBAL</span>
            <p className="text-xs text-gray-500 mt-1">Empowering the Somali technology community globally.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400 font-mono">
            <button onClick={() => onExploreTools()} className="hover:text-white transition-colors cursor-pointer">AI Tools</button>
            <button onClick={onStartLearning} className="hover:text-white transition-colors cursor-pointer">AI Academy</button>
            <button onClick={onOpenMohamed} className="hover:text-white transition-colors cursor-pointer">Support</button>
            <span className="text-gray-700">|</span>
            <span className="text-gray-500 font-normal">Contact: +252710618182</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
            <span>TikTok</span>
            <span>YouTube</span>
            <span>Instagram</span>
            <span>X</span>
          </div>

        </div>
        <p className="text-center text-[10px] text-gray-700 mt-8 font-mono">© 2026 SMARSOM Global AI Platform. Developed for Somali digital capacity. Managed by Eng. Mohamed M. Abdi.</p>
      </footer>

    </div>
  );
}
