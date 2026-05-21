import React, { useState } from "react";
import { 
  Video, Sparkles, Wand2, RefreshCw, AudioLines, Copy, 
  Check, Play, Pause, Smartphone, Monitor, ChevronRight 
} from "lucide-react";
import { UserProgress } from "../types";

interface AIVideoGeneratorProps {
  onSaveScript: (script: any) => void;
}

export default function AIVideoGenerator({ onSaveScript }: AIVideoGeneratorProps) {
  const [topic, setTopic] = useState("");
  const [voice, setVoice] = useState("Kore");
  const [ratio, setRatio] = useState("9:16");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Output states
  const [generatedScript, setGeneratedScript] = useState<any | null>(null);
  
  // TTS audio playback emulator states
  const [playingSceneIdx, setPlayingSceneIdx] = useState<number | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const loadingMessages = [
    "Contacting SMARSOM AI systems...",
    "Drafting viral consecutive script captions in Somali...",
    "Staging multi-scene cinematic storyboard frames...",
    "Aligning background sound effects & narrator guidelines...",
    "Validating JSON structure..."
  ];

  const triggerGeneration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;

    setLoading(true);
    setGeneratedScript(null);
    setLoadingStep(0);

    // Simulate ticking through loading messages for delightful loading feedback
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < loadingMessages.length - 1) return prev + 1;
        return prev;
      });
    }, 1500);

    try {
      const res = await fetch("/api/gemini/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: topic,
          voiceName: voice,
          videoRatio: ratio
        }),
      });

      const data = await res.json();
      clearInterval(interval);

      if (res.ok && data.title) {
        setGeneratedScript(data);
        // Persist generated script to user progress
        onSaveScript({
          id: `scr-${Date.now()}`,
          prompt: topic,
          title: data.title,
          script: data.script,
          storyboard: data.storyboard,
          voiceName: voice,
          videoRatio: ratio,
          createdAt: new Date().toLocaleDateString()
        });
      } else {
        alert("Waan ka xumahay, waan ku guul darreynay inaan abuurno script-ka. Fadlan mar kale isku day!");
      }
    } catch (err) {
      console.error(err);
      clearInterval(interval);
      alert("Cilad dhanka xiriirka server-ka ayaa dhacday.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 3000);
  };

  const handlePlayTTS = (sceneIdx: number, text: string) => {
    if (playingSceneIdx === sceneIdx) {
      window.speechSynthesis.cancel();
      setPlayingSceneIdx(null);
      return;
    }

    window.speechSynthesis.cancel();
    setPlayingSceneIdx(sceneIdx);

    // Web Speech synthesis (support standard translation read out)
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "so-SO"; // Set Somali if supported, fallback to default English
    
    utterance.onend = () => {
      setPlayingSceneIdx(null);
    };
    utterance.onerror = () => {
      setPlayingSceneIdx(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="ai-video-generator-portal">
      
      {/* Title */}
      <div className="mb-8 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
          <Video className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Turban Video Generator</h1>
          <p className="text-xs text-gray-400 mt-1">
            Compose high-impact TikTok, YouTube Shorts & reels scripts with storyboards prompts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Input parameters panel (2/5 size) */}
        <div className="lg:col-span-2">
          <div className="bg-[#111] border border-gray-900 rounded-2xl p-6 space-y-6">
            
            <h2 className="text-base font-display font-bold text-white border-b border-gray-950 pb-3 flex items-center gap-2">
              <Wand2 className="w-4.5 h-4.5 text-blue-500" />
              <span>Video Configuration</span>
            </h2>

            <form onSubmit={triggerGeneration} className="space-y-4">
              
              {/* Prompt Topic */}
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-mono">Video Subject / Prompt Description</label>
                <textarea
                  rows={4}
                  required
                  disabled={loading}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Explain why local Somali tech students should utilize GitHub, write down visual scripts for beginner..."
                  className="w-full bg-[#161616] border border-gray-800 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
                ></textarea>
              </div>

              {/* Presenter voice */}
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-mono">Presenter voice actor</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setVoice("Kore")}
                    className={`p-3 rounded-xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      voice === "Kore"
                        ? "bg-blue-950/40 border-blue-800 text-blue-300"
                        : "bg-[#161616] border-transparent text-gray-400"
                    }`}
                  >
                    <span className="font-bold">Kore (Male)</span>
                    <span className="text-[9px] text-gray-500 font-normal">Deep & Professional</span>
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setVoice("Puck")}
                    className={`p-3 rounded-xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      voice === "Puck"
                        ? "bg-purple-950/40 border-purple-800 text-purple-300"
                        : "bg-[#161616] border-transparent text-gray-400"
                    }`}
                  >
                    <span className="font-bold">Puck (Female)</span>
                    <span className="text-[9px] text-gray-500 font-normal">Fast & High Energy</span>
                  </button>
                </div>
              </div>

              {/* Video Framing ratio layout */}
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-mono font-medium">Framing Ratio</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setRatio("9:16")}
                    className={`p-3 rounded-xl border text-xs flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      ratio === "9:16"
                        ? "bg-blue-950/40 border-blue-800 text-blue-300"
                        : "bg-[#161616] border-transparent text-gray-400"
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-gray-400" />
                    <span className="font-bold">9:16 Vertical</span>
                    <span className="text-[8px] text-gray-500 font-normal">TikTok, Shorts, IG Reels</span>
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setRatio("16:9")}
                    className={`p-3 rounded-xl border text-xs flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      ratio === "16:9"
                        ? "bg-purple-950/40 border-purple-800 text-purple-300"
                        : "bg-[#161616] border-transparent text-gray-400"
                    }`}
                  >
                    <Monitor className="w-5 h-5 text-gray-400" />
                    <span className="font-bold">16:9 Horizontal</span>
                    <span className="text-[8px] text-gray-500 font-normal">YouTube Landscape, TV</span>
                  </button>
                </div>
              </div>

              {/* Generate button */}
              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 active:scale-[0.99] text-white py-3.5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50 transition-all shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate Script & Storyboard</span>
              </button>

            </form>

          </div>
        </div>

        {/* Output presentation dashboard column (3/5 layout) */}
        <div className="lg:col-span-3">
          
          {loading ? (
            <div className="bg-[#111]/40 border border-gray-900 rounded-3xl p-16 text-center space-y-6">
              <RefreshCw className="w-10 h-10 text-purple-500 animate-spin mx-auto" />
              <div>
                <h3 className="text-white font-bold text-base">We are drafting your AI production</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto mt-2 font-mono">
                  {loadingMessages[loadingStep]}
                </p>
              </div>

              <div className="w-full max-w-xs bg-gray-900 h-1 rounded-full mx-auto overflow-hidden">
                <div 
                  className="bg-purple-500 h-full transition-all duration-1000"
                  style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                ></div>
              </div>
            </div>
          ) : generatedScript ? (
            <div className="space-y-6">
              
              {/* Output Header block */}
              <div className="bg-[#111] border border-gray-900 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <span className="text-[9px] bg-blue-950 text-blue-300 font-mono px-2 py-0.5 rounded-full">
                    ✓ Compiled with Gemini 3.5 Flash
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mt-1.5">{generatedScript.title}</h3>
                </div>

                <button
                  onClick={() => handleCopy(generatedScript.script, "script")}
                  className="bg-gray-900 hover:bg-gray-800 text-xs text-gray-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-gray-800 cursor-pointer"
                >
                  {copiedText === "script" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedText === "script" ? "Copied" : "Copy Full Script"}</span>
                </button>
              </div>

              {/* Dedicated script prose block */}
              <div className="bg-[#111] border border-gray-900 rounded-2xl p-6">
                <h4 className="text-xs font-mono text-gray-400 border-b border-gray-950 pb-2 mb-4">Consecutive Voiceover Text (Somali)</h4>
                <p className="text-sm text-gray-300 leading-relaxed font-sans whitespace-pre-wrap">
                  {generatedScript.script}
                </p>
              </div>

              {/* Storyboards breakdown */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono text-[#666] flex items-center gap-2">
                  <AudioLines className="w-4 h-4 text-purple-400" />
                  <span>3-Scene Visual Storyboard Images Prompt card</span>
                </h4>

                {Array.isArray(generatedScript.storyboard) && generatedScript.storyboard.map((scene: any, idx: number) => {
                  const isPlaying = playingSceneIdx === idx;

                  return (
                    <div 
                      key={idx} 
                      className="bg-[#111] border border-gray-900 hover:border-gray-850 rounded-2xl p-5 overflow-hidden flex flex-col md:flex-row gap-5 transition-all"
                    >
                      <div className="md:w-16 h-16 shrink-0 bg-blue-950/30 rounded-xl flex items-center justify-center border border-blue-900/10 text-blue-400 font-display font-bold text-lg">
                        S0{scene.scene || idx + 1}
                      </div>

                      <div className="flex-1 min-w-0 space-y-3">
                        <div>
                          <span className="text-[9px] text-[#555] uppercase tracking-wider font-mono">Midjourney / Leonardo Image Prompt:</span>
                          <p className="text-xs text-purple-300 font-mono italic whitespace-pre-wrap select-all leading-normal">
                            {scene.description}
                          </p>
                        </div>

                        <div className="bg-[#151515] p-3 rounded-xl border border-gray-900">
                          <span className="text-[9px] text-gray-500 uppercase font-mono">Audio Cue & Dialogue:</span>
                          <p className="text-xs text-gray-300 mt-1">{scene.audio}</p>
                        </div>
                      </div>

                      {/* Action buttons per scene */}
                      <div className="flex flex-row md:flex-col gap-2 shrink-0 justify-end md:justify-start">
                        <button
                          onClick={() => handleCopy(scene.description, `scene-${idx}`)}
                          className="p-2 bg-gray-900 hover:bg-gray-800 text-gray-400 hover:text-white rounded-lg border border-gray-800 cursor-pointer text-xs flex items-center gap-1"
                          title="Copy prompt"
                        >
                          {copiedText === `scene-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span className="md:hidden">Copy Prompt</span>
                        </button>
                        <button
                          onClick={() => handlePlayTTS(idx, scene.audio)}
                          className={`p-2 rounded-lg border cursor-pointer text-xs flex items-center gap-1 ${
                            isPlaying 
                              ? "bg-purple-950/40 border-purple-800 text-purple-300" 
                              : "bg-gray-900 hover:bg-gray-800 border-gray-800 text-gray-400 hover:text-white"
                          }`}
                          title="Speak voiceover"
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5 animate-pulse" /> : <Play className="w-3.5 h-3.5" />}
                          <span className="md:hidden">{isPlaying ? "Pause" : "Play Voice"}</span>
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          ) : (
            <div className="bg-[#111]/30 border border-gray-900 rounded-3xl p-20 text-center text-gray-500">
              <Video className="w-12 h-12 mx-auto mb-4 text-[#444]" />
              <h3 className="text-white font-semibold text-sm">Your visual production room is empty</h3>
              <p className="text-xs text-gray-400 max-w-xs mx-auto mt-2 leading-relaxed">
                Configure guidelines on the left parameter block and click generate to invoke deep storytelling script frameworks dynamically.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
