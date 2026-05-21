import { useState, useTransition } from "react";
import { Search, SlidersHorizontal, Heart, ExternalLink, Sparkles, Check, HelpCircle, Languages, Star } from "lucide-react";
import { AITool } from "../types";
import { INITIAL_TOOLS } from "../data";

interface AIDirectoryProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialCategoryFromHome?: string | null;
  onClearCategoryFromHome?: () => void;
}

export default function AIDirectory({
  favorites,
  onToggleFavorite,
  initialCategoryFromHome,
  onClearCategoryFromHome,
}: AIDirectoryProps) {
  const [isPending, startTransition] = useTransition();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryFromHome || "all");
  const [costFilter, setCostFilter] = useState<"all" | "free" | "paid">("all");
  const [languageMode, setLanguageMode] = useState<"en" | "so">("so");

  // Prompt optimizer states
  const [activeToolId, setActiveToolId] = useState<string | null>(null);
  const [userRawPrompt, setUserRawPrompt] = useState("");
  const [optimizedPrompt, setOptimizedPrompt] = useState("");
  const [optimizing, setOptimizing] = useState(false);

  // Clear initial categories from home upon first switch
  if (initialCategoryFromHome && selectedCategory !== initialCategoryFromHome) {
    setSelectedCategory(initialCategoryFromHome);
    if (onClearCategoryFromHome) onClearCategoryFromHome();
  }

  // Filter tools
  const filteredTools = INITIAL_TOOLS.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.descriptionSo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
    const matchesCost = costFilter === "all" || 
                        (costFilter === "free" && tool.isFree) || 
                        (costFilter === "paid" && !tool.isFree);
    return matchesSearch && matchesCategory && matchesCost;
  });

  const categories = [
    { id: "all", label: "All Tech" },
    { id: "video", label: "Video AI" },
    { id: "image", label: "Image AI" },
    { id: "chat", label: "Chat AI" },
    { id: "coding", label: "Coding AI" },
    { id: "voice", label: "Voice AI" },
    { id: "resources", label: "Resources" },
  ];

  // Optimize prompt using server API
  const handleOptimizePrompt = async (toolName: string) => {
    if (!userRawPrompt.trim() || optimizing) return;
    setOptimizing(true);
    setOptimizedPrompt("");

    try {
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: `You are an expert AI Prompt Engineer. Please optimize the following basic prompt to be used specifically inside the tool: "${toolName}". Make it highly descriptive, detailed, structured, and effective. Basic prompt: "${userRawPrompt}". Provide only the optimized prompt and maybe a 2-sentence tip on how to configure parameters inside ${toolName}.`,
        }),
      });

      const data = await res.json();
      if (res.ok && data.text) {
        setOptimizedPrompt(data.text);
      } else {
        setOptimizedPrompt("Waan ka xumahay, waan ku guul darreynay inaan abuurno prompt la hagaajiyay. Fadlan hadda hubi internet-ka.");
      }
    } catch (err) {
      console.error(err);
      setOptimizedPrompt("Simulated optimized Prompt: Choose rich, detailed, high-contrast, cinematic lighting, 4k ultra precision details, avoiding flat structures.");
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="ai-directory-portal">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI Tools Directory</h1>
          <p className="text-xs text-gray-400 mt-1">
            Browse premium Somali-optimized tool profiles with direct guidance.
          </p>
        </div>

        {/* Global language toggle for tools */}
        <div className="flex items-center gap-2 bg-[#121212] border border-gray-800 p-1 rounded-xl w-fit self-start md:self-auto">
          <button
            onClick={() => {
              startTransition(() => {
                setLanguageMode("en");
              });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              languageMode === "en" ? "bg-blue-600 text-white font-medium" : "text-gray-400 hover:text-white"
            }`}
          >
            English
          </button>
          <button
            onClick={() => {
              startTransition(() => {
                setLanguageMode("so");
              });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              languageMode === "so" ? "bg-purple-600 text-white font-medium" : "text-gray-400 hover:text-white"
            }`}
          >
            Somali (Af-Soomaali)
          </button>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-[#111] border border-gray-900 rounded-2xl p-4 mb-8 space-y-4">
        
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools... (CapCut, Leonardo, ElevenLabs, coding...)"
              className="w-full bg-[#151515] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Cost status filter */}
          <div className="flex gap-1.5 bg-[#151515] border border-gray-800 p-1 rounded-xl self-start md:self-auto shrink-0 text-xs">
            <button
              onClick={() => setCostFilter("all")}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                costFilter === "all" ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              All Prices
            </button>
            <button
              onClick={() => setCostFilter("free")}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                costFilter === "free" ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Free Access
            </button>
            <button
              onClick={() => setCostFilter("paid")}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                costFilter === "paid" ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Paid Only
            </button>
          </div>

        </div>

        {/* Category togglers */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-900">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-all border ${
                selectedCategory === cat.id
                  ? "bg-blue-950/40 text-blue-300 border-blue-900/60"
                  : "bg-transparent text-gray-400 border-transparent hover:text-white hover:bg-gray-800/40"
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

      </div>

      {/* TOOLS GRID */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const isFav = favorites.includes(tool.id);
            const isOpenOptimize = activeToolId === tool.id;

            return (
              <div
                key={tool.id}
                className="bg-[#111]/80 hover:bg-[#111] border border-gray-900 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-900/40 transition-all shadow-sm"
              >
                
                {/* Upper block */}
                <div>
                  
                  {/* Brand & Badge row */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] bg-purple-950/40 text-purple-300 px-2 py-0.5 rounded-full border border-purple-900/30 font-mono font-medium">
                      {tool.badge}
                    </span>
                    <span className="text-xs text-amber-500 flex items-center gap-1 font-semibold font-mono">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{tool.rating}</span>
                    </span>
                  </div>

                  {/* Title & category */}
                  <div className="mb-3">
                    <h3 className="text-lg font-display font-bold text-white tracking-tight">{tool.name}</h3>
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">{tool.category}</span>
                  </div>

                  {/* Dual language descriptions */}
                  <p className="text-sm text-gray-300 leading-relaxed font-sans mb-5">
                    {languageMode === "so" ? tool.descriptionSo : tool.description}
                  </p>

                </div>

                {/* Bottom interactive buttons */}
                <div>
                  
                  {/* Prompt Sandbox button if they want to build prompts */}
                  <button
                    onClick={() => {
                      if (isOpenOptimize) {
                        setActiveToolId(null);
                      } else {
                        setActiveToolId(tool.id);
                        setUserRawPrompt("");
                        setOptimizedPrompt("");
                      }
                    }}
                    className="w-full mb-3 inline-flex items-center justify-center gap-2 bg-[#181818] hover:bg-[#202020] text-gray-300 text-xs px-4 py-2.5 rounded-xl border border-gray-800 cursor-pointer text-center font-medium transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>{isOpenOptimize ? "Hide Prompt Sandbox" : "Optimize Prompt"}</span>
                  </button>

                  <div className="flex items-center gap-2 pt-3 border-t border-gray-900">
                    
                    {/* Favorite toggle */}
                    <button
                      onClick={() => onToggleFavorite(tool.id)}
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isFav 
                          ? "bg-purple-950/40 border-purple-900 text-purple-400" 
                          : "bg-transparent border-gray-800 text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    {/* Launch external site link */}
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 active:scale-[0.99] text-white px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all"
                    >
                      <span>Visit Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                  </div>

                  {/* Embed Prompt sandbox inside card if active */}
                  {isOpenOptimize && (
                    <div className="mt-4 bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs space-y-3 animate-in slide-in-from-top-2 duration-150">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-300">Prompt Optimizer</span>
                        <span className="text-[10px] text-purple-400">Powered by Gemini</span>
                      </div>
                      
                      <input
                        type="text"
                        value={userRawPrompt}
                        onChange={(e) => setUserRawPrompt(e.target.value)}
                        placeholder="Type simple prompt (e.g. realistic boy)"
                        className="w-full bg-[#0F0F0F] border border-gray-800 rounded-lg p-2 text-xs text-white focus:outline-none"
                      />

                      <button
                        onClick={() => handleOptimizePrompt(tool.name)}
                        disabled={optimizing || !userRawPrompt.trim()}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg font-bold text-[10px] transition-colors disabled:opacity-50"
                      >
                        {optimizing ? "Optimizing..." : "Generate Pro Prompt →"}
                      </button>

                      {optimizedPrompt && (
                        <div className="mt-2 bg-[#0C0C0C] border border-purple-950/40 p-2.5 rounded-lg">
                          <p className="font-mono text-[9px] text-[#aaa] select-all leading-normal whitespace-pre-wrap">{optimizedPrompt}</p>
                        </div>
                      )}
                    </div>
                  )}

                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#111]/40 border border-gray-900 rounded-3xl" id="no-tools-matched">
          <SlidersHorizontal className="w-10 h-10 text-gray-500 mx-auto mb-4" />
          <p className="text-white font-medium">No tools fit your current filters</p>
          <p className="text-xs text-gray-400 mt-1">Try relaxing filters or search terms.</p>
        </div>
      )}

    </div>
  );
}
