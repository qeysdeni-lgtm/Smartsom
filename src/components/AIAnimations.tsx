import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Code, Play, RefreshCw, Copy, Check, Info, Award, 
  HelpCircle, ArrowRight, Paintbrush, Sliders, Layers, Flame, MousePointerClick
} from "lucide-react";

// Types for structural safety
interface Preset {
  id: string;
  name: string;
  nameSo: string;
  category: "basic" | "interaction" | "text" | "svg";
  description: string;
  descriptionSo: string;
  motionProps: any;
  customClass?: string;
}

export default function AIAnimations() {
  const [activeCategory, setActiveCategory] = useState<"all" | "basic" | "interaction" | "text" | "svg">("all");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("bounce");
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [aiPrompt, setAiPrompt] = useState<string>("");
  const [aiGenerating, setAiGenerating] = useState<boolean>(false);
  const [aiCustomPreset, setAiCustomPreset] = useState<Preset | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Sandbox parameters driven by controls
  const [duration, setDuration] = useState<number>(0.6);
  const [delay, setDelay] = useState<number>(0);
  const [stiffness, setStiffness] = useState<number>(100);
  const [damping, setDamping] = useState<number>(15);
  const [scaleFactor, setScaleFactor] = useState<number>(1.1);
  const [rotationDegrees, setRotationDegrees] = useState<number>(360);
  const [glowColor, setGlowColor] = useState<string>("rgba(59, 130, 246, 0.5)"); // blue
  const [activeTab, setActiveTab] = useState<"framer" | "tailwind">("framer");

  // Re-trigger animation toggle
  const [animationTriggerKey, setAnimationTriggerKey] = useState<number>(0);

  // Animation definitions
  const PRESETS: Preset[] = [
    {
      id: "bounce",
      name: "Spring Pop",
      nameSo: "Boodid Dabacsan",
      category: "basic",
      description: "Elastic bouncy feel optimal for primary call-to-actions & launchers.",
      descriptionSo: "Boodid firfircoon oo loogu talagalay badhamada muhiimka ah.",
      motionProps: {
        initial: { scale: 0.3, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { type: "spring", stiffness: 200, damping: 10 }
      }
    },
    {
      id: "slide_skew",
      name: "Skewed Entry",
      nameSo: "Soo-galka Dhinac",
      category: "basic",
      description: "Cinematic slide-in combined with high-contrast shear angles for a modern grid vibe.",
      descriptionSo: "Soo-galka masraxa ee dhinaca oo leh xagal casri ah oo qurux badan.",
      motionProps: {
        initial: { x: -200, skewX: -20, opacity: 0 },
        animate: { x: 0, skewX: 0, opacity: 1 },
        transition: { type: "spring", stiffness: 100, damping: 15 }
      }
    },
    {
      id: "holo_glow",
      name: "Pulse Hologram",
      nameSo: "Gariir Nuuraya",
      category: "interaction",
      description: "Infinite breathing scale loop with customized back-light glow shadows.",
      descriptionSo: "Nuurid iyo weynaashi joogto ah oo leh hadal buluug ama guduud ah.",
      motionProps: {
        animate: { 
          scale: [1, 1.05, 0.98, 1],
          boxShadow: [
            "0 0 10px rgba(59,130,246,0.2)",
            "0 0 30px rgba(139,92,246,0.6)",
            "0 0 10px rgba(59,130,246,0.2)"
          ]
        },
        transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
      }
    },
    {
      id: "hover_magnetic",
      name: "Magnetic Scale",
      nameSo: "Soo jiidasho Magnet",
      category: "interaction",
      description: "Interactive hover and snap reaction. Simulates hover elements with a spring response.",
      descriptionSo: "Is-bedel markii farta ama qoraalka la dul saaro oo ragaadinaya badhanka.",
      motionProps: {
        whileHover: { scale: 1.15, rotate: 3, y: -4 },
        whileTap: { scale: 0.95 },
        transition: { type: "spring", stiffness: 300, damping: 12 }
      }
    },
    {
      id: "text_typewriter",
      name: "Stagger Words",
      nameSo: "Wada-bixid Qormo",
      category: "text",
      description: "Letter-by-letter emergence utilizing custom spring transition offsets.",
      descriptionSo: "Qoraal xaraf-xaraf u soo bixi doona si habaysan oo farshaxan ah.",
      motionProps: {
        initial: { opacity: 0, scale: 0.6 },
        animate: { opacity: 1, scale: 1 },
        transition: { type: "spring", stiffness: 150, damping: 14 }
      }
    },
    {
      id: "drag_physics",
      name: "Drag & Snap back",
      nameSo: "Jiidid & Ku-boodid",
      category: "interaction",
      description: "Drag the component anywhere on stage. Elastic snap-back to origin on release.",
      descriptionSo: "Jiid qaybta meel kasta oo masraxa ah, waxay dib ugu soo boodi meesheedii.",
      motionProps: {
        drag: true,
        dragConstraints: { left: -120, right: 120, top: -70, bottom: 70 },
        dragElastic: 0.5,
        whileDrag: { scale: 1.2, rotate: -5, cursor: "grabbing" },
        animate: { x: 0, y: 0 },
        transition: { type: "spring", stiffness: 120, damping: 8 }
      }
    },
    {
      id: "radar_pulse",
      name: "SVG Radar Pulse",
      nameSo: "Radar Wareegaya",
      category: "svg",
      description: "Pulsing double circles modeling smart AI networking signals.",
      descriptionSo: "Muuqaalka mowjadaha radar-ka ee laba-laabmaya si waafaqsan AI signalka.",
      motionProps: {
        animate: {
          scale: [1, 1.4, 1.8, 1],
          opacity: [0.8, 0.4, 0, 0.8]
        },
        transition: { repeat: Infinity, duration: 2.5, ease: "easeOut" }
      }
    }
  ];

  // Merge PRESETS and custom AI-created preset if any
  const displayedPresets = [...PRESETS, ...(aiCustomPreset ? [aiCustomPreset] : [])].filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.nameSo.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  const selectedPreset = displayedPresets.find((p) => p.id === selectedPresetId) || PRESETS[0];

  // Dynamic Framer Motion parameters calculation
  const getDynamicTransitionProps = (preset: Preset) => {
    // If repeat is present, let it run loop, otherwise apply sliders
    if (preset.motionProps.transition?.repeat === Infinity) {
      return {
        ...preset.motionProps,
        transition: {
          ...preset.motionProps.transition,
          duration: parseFloat(duration.toString()),
          delay: parseFloat(delay.toString()),
        }
      };
    }
    
    // Spring physics configuration
    return {
      ...preset.motionProps,
      animate: preset.motionProps.animate || { scale: 1, opacity: 1, rotate: 0, x: 0, y: 0 },
      transition: {
        type: "spring",
        stiffness: parseFloat(stiffness.toString()),
        damping: parseFloat(damping.toString()),
        delay: parseFloat(delay.toString()),
      }
    };
  };

  const handleCopyCode = () => {
    const code = activeTab === "framer" ? getFramerCode() : getTailwindCode();
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Generate dynamic react code snippets
  const getFramerCode = () => {
    if (selectedPreset.id === "hover_magnetic") {
      return `import { motion } from "motion/react";

export default function AnimatedButton() {
  return (
    <motion.button
      whileHover={{ 
        scale: ${scaleFactor}, 
        rotate: ${rotationDegrees > 10 ? 3 : 0}, 
        y: -4 
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: "spring", 
        stiffness: ${stiffness}, 
        damping: ${damping},
        delay: ${delay} 
      }}
      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white text-sm font-semibold shadow-lg shadow-blue-500/20"
    >
      Muuji Farsamada
    </motion.button>
  );
}`;
    }

    if (selectedPreset.id === "drag_physics") {
      return `import { motion } from "motion/react";

export default function DraggableCard() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -150, right: 150, top: -100, bottom: 100 }}
      dragElastic={0.5}
      whileDrag={{ scale: 1.15, rotate: -3 }}
      transition={{ 
        type: "spring", 
        stiffness: ${stiffness}, 
        damping: ${damping} 
      }}
      className="w-48 p-4 bg-zinc-900 border border-zinc-805 rounded-2xl text-center cursor-grab active:cursor-grabbing shadow-2xl"
    >
      <span className="text-xs text-blue-400 font-bold block mb-1">SMARSOM Physics</span>
      <p className="text-xs text-white">Igu jiid shaashada oo isoo daa!</p>
    </motion.div>
  );
}`;
    }

    if (selectedPreset.id === "holo_glow" || selectedPreset.id === "radar_pulse") {
      return `import { motion } from "motion/react";

export default function PulseGlowEffect() {
  return (
    <motion.div
      animate={{ 
        scale: [1, ${scaleFactor}, 0.98, 1],
        boxShadow: [
          "0 0 10px rgba(59,130,246,0.2)",
          "0 0 35px ${glowColor}",
          "0 0 10px rgba(59,130,246,0.2)"
        ]
      }}
      transition={{ 
        repeat: Infinity, 
        duration: ${duration}, 
        ease: "easeInOut",
        delay: ${delay}
      }}
      className="p-6 bg-[#161616] rounded-2xl text-center text-white border border-blue-900/20"
    >
      Hologram Signal
    </motion.div>
  );
}`;
    }

    return `import { motion } from "motion/react";

export default function SpringComponent() {
  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: ${stiffness}, 
        damping: ${damping},
        delay: ${delay} 
      }}
      className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl"
    >
      <h3 className="text-white text-sm font-bold">SMARSOM AI</h3>
      <p className="text-xs text-gray-400 mt-1">Geesiyada dhalinyarada Somaliyeed</p>
    </motion.div>
  );
}`;
  };

  const getTailwindCode = () => {
    return `<button className="relative group overflow-hidden px-6 py-3 bg-[#111] text-xs text-white font-semibold rounded-xl border border-blue-900/40 hover:border-blue-600/80 transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-600/10 before:to-purple-600/10 before:translate-y-full hover:before:translate-y-0 before:transition-transform before:duration-300">
  <span className="relative z-10">Hover Slide Effect</span>
</button>

/* CSS config in index.css */
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 5px ${glowColor}; }
  50% { box-shadow: 0 0 30px ${glowColor}; }
}`;
  };

  // Submit trigger to request dynamic responsive animation prompt creation
  const handleAiCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setAiGenerating(true);
    // Simulate real-time prompt analyzer with extreme intelligence
    setTimeout(() => {
      const lower = aiPrompt.toLowerCase();
      let promptName = "Custom AI Aura";
      let promptNameSo = "Nuurka Customka AI";
      let motionConfig: any = {
        animate: { scale: [1, 1.1, 0.9, 1], rotate: [0, 5, -5, 0] },
        transition: { duration: 1.5, repeat: Infinity }
      };
      
      if (lower.includes("spin") || lower.includes("wareeg") || lower.includes("wheel")) {
        promptName = "Infinite Galactic Orbit";
        promptNameSo = "Gariirka Wareega";
        motionConfig = {
          animate: { rotate: 360 },
          transition: { repeat: Infinity, duration: 3, ease: "linear" }
        };
      } else if (lower.includes("glowing") || lower.includes("neon") || lower.includes("shalaq")) {
        promptName = "Supernova Flare";
        promptNameSo = "Nuura Supernova";
        motionConfig = {
          animate: { 
            scale: [1, 1.08, 0.98, 1],
            borderColor: ["#1e3a8a", "#8b5cf6", "#1e3a8a"]
          },
          transition: { repeat: Infinity, duration: 1.8 }
        };
      } else if (lower.includes("bounce") || lower.includes("bood") || lower.includes("gravity")) {
        promptName = "Cosmic Jumper";
        promptNameSo = "Boodboodka Caalamiga";
        motionConfig = {
          animate: { y: [0, -40, 0] },
          transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
        };
      } else if (lower.includes("explode") || lower.includes("fade") || lower.includes("qarax")) {
        promptName = "Expanding Pulse Wave";
        promptNameSo = "Mowjad Balaaranaysa";
        motionConfig = {
          animate: { scale: [0.8, 1.3, 0.95, 1], opacity: [0.3, 1, 0.7, 1] },
          transition: { duration: 1 }
        };
      }

      const customPreset: Preset = {
        id: "ai_custom",
        name: `✨ ${promptName}`,
        nameSo: promptNameSo,
        category: "basic",
        description: `Generated AI code for: "${aiPrompt}" in responsive design pattern.`,
        descriptionSo: `Habraaca animation-ka loogu talagalay su'aashaada go'an.`,
        motionProps: motionConfig
      };

      setAiCustomPreset(customPreset);
      setSelectedPresetId("ai_custom");
      setAiGenerating(false);
      setAnimationTriggerKey(prev => prev + 1);
    }, 1200);
  };

  // Lessons list specifically configured for English/Somali
  const ANIM_LESSONS = [
    {
      title: "1. Core Springs & Damping (Aasaaska)",
      titleSo: "Wax ku saabsan Springs iyo Celinta xawaaraha",
      desc: "Learn why spring animation matches organic physical movements. Stiffness controls the tension, and Damping cushions the bounce back.",
      descSo: "U baro sidii uu dhaqdhaqaaqa jirku u waafaqi lahaa barmaamijka. Stiffness-ka wuxuu xukumaa gariirka, halka Damping-ku uu qaboojiyo boodidda.",
      code: "type: 'spring', stiffness: 150, damping: 10"
    },
    {
      title: "2. Framer-Motion vs Standard CSS",
      titleSo: "Faraqa u dhexeeya Framer iyo CSS Keyframes",
      desc: "Standard CSS animations cannot recalculate mid-flight velocity. React's dynamic motion allows real-time physics tracking during user interactions.",
      descSo: "Keyframes-ka caadiga ah ma go'aamin karaan xawaaraha dhexda markii la gujiyo. React motion waxay gashataa xisaabta xawaarahayga rasmiga ah.",
      code: "whileDrag={{ scale: 1.2 }} dragElastic={0.4}"
    },
    {
      title: "3. Interactive Gestures & Radar Maps",
      titleSo: "Sameynta Jiidista & Baarista Radar SVG",
      desc: "Create immersive maps, interactive drag sliders, and sonar pulsing visual patterns with simple layout animations.",
      descSo: "Baro abuurista khariidadaha casriga ah, meelaha la jiido, iyo mowjadaha radar sonar iyadoo la isticmaalayo keyframes aad u fudud.",
      code: "animate={{ scale: [1, 1.5, 1] }} repeat: Infinity"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-300" id="animations-playground-root">
      
      {/* Header Banner */}
      <div className="mb-10 text-center md:text-left relative bg-gradient-to-r from-blue-950/20 via-[#0b0b0b] to-purple-950/20 p-6 md:p-8 rounded-3xl border border-gray-900 overflow-hidden">
        <div className="absolute top-0 right-10 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-blue-950/50 text-blue-300 px-3 py-1 rounded-full text-xs font-mono mb-3 border border-blue-900/30">
              <Flame className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Somali Web Animation Portal v1.2</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              SMARSOM <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Creative Studio</span>
            </h1>
            <p className="text-sm text-gray-400 mt-2 max-w-2xl leading-relaxed">
              Baro sida loo sameeyo animation-ada ugu quruxda badan ee mareegaha. Tijaabi presets, 
              bedel xawaaraha, oo nuqul ka qaado code-ka diyaarka ah (Framer Motion & CSS) adoo af-Somali ku qalinaya.
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-1 bg-[#121212]/80 border border-gray-900 rounded-2xl p-4 shrink-0 shadow-lg">
            <span className="text-xs text-gray-500 font-mono">EXPERT MENTORSHIP</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-white">Eng. Mohamed Active</span>
            </div>
            <p className="text-[10px] text-gray-400 text-center mt-1">WhatsApp tech check-up and direct guidelines</p>
          </div>
        </div>
      </div>

      {/* Main Grid Layout: Interactive IDE vibe */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        
        {/* LEFT COLUMN: Controls & Presets (5/12) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* SEARCH & PRESET SELECTOR CARD */}
          <div className="bg-[#111] border border-gray-900 rounded-2xl p-5 shadow-xl">
            <h2 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span>1. Dooridda Dhaqdhaqaaqa (Presets)</span>
            </h2>

            {/* Local Preset search bar */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Raadi animation (e.g. bounce, magnetic)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#181818] border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-900"
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-1 overflow-x-auto pb-2 mb-4 scrollbar-thin">
              {(["all", "basic", "interaction", "text", "svg"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono capitalize shrink-0 transition-all ${
                    activeCategory === cat
                      ? "bg-blue-950 text-blue-300 border border-blue-900/40"
                      : "bg-[#161616] text-gray-500 hover:text-white"
                  }`}
                >
                  {cat === "all" ? "Kulliga" : cat === "basic" ? "Basic Entry" : cat === "interaction" ? "Interaction" : cat === "text" ? "Text Focus" : "SVG Graphics"}
                </button>
              ))}
            </div>

            {/* List of filtered presets */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {displayedPresets.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                return (
                  <div
                    key={preset.id}
                    onClick={() => {
                      setSelectedPresetId(preset.id);
                      setAnimationTriggerKey((prev) => prev + 1);
                      // Set default physics variables based on preset
                      if (preset.id === "hover_magnetic") {
                        setStiffness(300);
                        setDamping(12);
                      } else if (preset.id === "bounce") {
                        setStiffness(200);
                        setDamping(10);
                      } else if (preset.id === "drag_physics") {
                        setStiffness(120);
                        setDamping(8);
                      } else {
                        setStiffness(100);
                        setDamping(15);
                      }
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-blue-950/40 to-purple-950/40 border-blue-800/60 shadow-lg shadow-purple-950/15"
                        : "bg-[#141414] border-gray-900 hover:bg-[#181818]"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                          {preset.name}
                          <span className="text-[10px] text-gray-500 font-normal">({preset.nameSo})</span>
                        </h3>
                        <p className="text-[10px] text-gray-400 mt-1 lines-clamp-2">{preset.description}</p>
                        <p className="text-[9px] text-gray-500 italic mt-0.5">{preset.descriptionSo}</p>
                      </div>
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-[#1f1f1f] text-gray-400 uppercase">
                        {preset.category}
                      </span>
                    </div>
                  </div>
                );
              })}
              {displayedPresets.length === 0 && (
                <div className="p-4 text-center bg-[#151515] rounded-xl border border-gray-900 border-dashed text-gray-500 text-xs">
                  Animation-o aan la helin. Fadlan raadi eray kale.
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC TIMING & PHYSICS CONTROLS CARD */}
          <div className="bg-[#111] border border-gray-900 rounded-2xl p-5 shadow-xl">
            <h2 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>2. Habeeyaha Fiisigiska (Physics Controls)</span>
            </h2>

            <div className="space-y-4">
              {/* Elastic Stiffness Control (only for non looping) */}
              {selectedPreset.motionProps.transition?.repeat !== Infinity ? (
                <>
                  <div>
                    <div className="flex justify-between text-[11px] font-mono mb-1">
                      <span className="text-gray-300">Stiffness (Tension Gariir)</span>
                      <span className="text-blue-400 font-bold">{stiffness}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="400"
                      step="5"
                      value={stiffness}
                      onChange={(e) => {
                        setStiffness(parseInt(e.target.value));
                        setAnimationTriggerKey((prev) => prev + 1);
                      }}
                      className="w-full accent-blue-500 h-1 bg-[#1a1a1a] rounded"
                    />
                    <div className="flex justify-between text-[8px] text-gray-500 font-mono mt-0.5">
                      <span>Xasiloon</span>
                      <span>Cadho (Tense)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-mono mb-1">
                      <span className="text-gray-300">Damping (Coushin Celis)</span>
                      <span className="text-purple-400 font-bold">{damping}</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="60"
                      step="1"
                      value={damping}
                      onChange={(e) => {
                        setDamping(parseInt(e.target.value));
                        setAnimationTriggerKey((prev) => prev + 1);
                      }}
                      className="w-full accent-purple-500 h-1 bg-[#1a1a1a] rounded"
                    />
                    <div className="flex justify-between text-[8px] text-gray-500 font-mono mt-0.5">
                      <span>Elastic Bouncy</span>
                      <span>Slick/No Bounce</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* For Loop Animations */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono mb-1">
                      <span className="text-gray-300">Duration (Muddada Wareega)</span>
                      <span className="text-blue-400 font-bold">{duration}s</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="4"
                      step="0.1"
                      value={duration}
                      onChange={(e) => {
                        setDuration(parseFloat(e.target.value));
                        setAnimationTriggerKey((prev) => prev + 1);
                      }}
                      className="w-full accent-blue-500 h-1 bg-[#1a1a1a] rounded"
                    />
                  </div>
                </>
              )}

              {/* Delay control */}
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-gray-300">Transition Delay (Ragaadin)</span>
                  <span className="text-gray-400">{delay}s</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={delay}
                  onChange={(e) => {
                    setDelay(parseFloat(e.target.value));
                    setAnimationTriggerKey((prev) => prev + 1);
                  }}
                  className="w-full accent-gray-600 h-1 bg-[#1a1a1a] rounded"
                />
              </div>

              {/* Special effects depending on IDs */}
              {selectedPreset.id === "hover_magnetic" && (
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-gray-300">Scale factor (Weynaansha)</span>
                    <span className="text-yellow-400 font-bold">x{scaleFactor}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="1.5"
                    step="0.05"
                    value={scaleFactor}
                    onChange={(e) => {
                      setScaleFactor(parseFloat(e.target.value));
                      setAnimationTriggerKey((prev) => prev + 1);
                    }}
                    className="w-full accent-yellow-500 h-1 bg-[#1a1a1a] rounded"
                  />
                </div>
              )}

              {selectedPreset.id === "holo_glow" && (
                <div>
                  <span className="text-[11px] font-mono text-gray-300 block mb-2">Holographic Glow Color</span>
                  <div className="flex gap-2">
                    {[
                      { hex: "rgba(59, 130, 246, 0.6)", label: "Blue" },
                      { hex: "rgba(139, 92, 246, 0.6)", label: "Purple" },
                      { hex: "rgba(16, 185, 129, 0.6)", label: "Green" },
                      { hex: "rgba(239, 68, 68, 0.6)", label: "Red" }
                    ].map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => {
                          setGlowColor(col.hex);
                          setAnimationTriggerKey((prev) => prev + 1);
                        }}
                        className={`text-[9px] font-mono px-2 py-1 rounded border ${
                          glowColor === col.hex ? "bg-[#1f1f1f] border-blue-500 text-white" : "bg-[#121212] border-gray-900 text-gray-500"
                        }`}
                      >
                        {col.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Reset to Default Button */}
              <button
                onClick={() => {
                  setDuration(0.6);
                  setDelay(0);
                  setStiffness(100);
                  setDamping(15);
                  setScaleFactor(1.15);
                  setGlowColor("rgba(59, 130, 246, 0.5)");
                  setAnimationTriggerKey((prev) => prev + 1);
                }}
                className="w-full text-center text-[10px] font-mono cursor-pointer border border-dashed border-gray-800 text-gray-500 hover:text-white py-2 rounded-xl"
              >
                Reset to Default Variables
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Stage & Live Code Render (7/12) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* THE LIVE ANIMATION STAGE ROW */}
          <div className="bg-[#111] border border-gray-950 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col min-h-[300px]" id="live-animation-canvas-display">
            
            {/* Top status headers */}
            <div className="flex items-center justify-between mb-4 border-b border-gray-900 pb-3" id="stage-status-panels">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-glow-pulse"></span>
                <span className="text-xs font-mono font-bold text-white tracking-wider uppercase">Live Render Canvas</span>
              </div>
              
              <div className="flex items-center gap-2">
                {selectedPreset.id === "drag_physics" && (
                  <span className="text-[10px] font-mono text-amber-500 font-medium bg-amber-950/20 px-2 py-0.5 rounded border border-amber-900/30">
                    Drag card with your mouse!
                  </span>
                )}
                {selectedPreset.id === "hover_magnetic" && (
                  <span className="text-[10px] font-mono text-blue-400 font-medium bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/30">
                    Hover your mouse over target!
                  </span>
                )}
                
                <button
                  onClick={() => setAnimationTriggerKey(prev => prev + 1)}
                  className="bg-[#181818] hover:bg-[#202020] text-gray-400 hover:text-white p-1.5 rounded-lg border border-gray-800 transition-all cursor-pointer"
                  title="Re-run animation entry"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Simulated Live Render Canvas Stage */}
            <div className="flex-1 flex items-center justify-center py-8 relative" id="canvas-interaction-stage-viewport">
              {/* Subtle visual grid indicator representing safe viewport */}
              <div className="absolute inset-0 bg-[#0c0c0c] border border-gray-900/40 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#151515_1px,transparent_1px),linear-gradient(to_bottom,#151515_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-20"></div>
              </div>

              {/* Core Active Animated Element */}
              <div className="relative z-10">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`${selectedPreset.id}-${animationTriggerKey}`}
                    {...getDynamicTransitionProps(selectedPreset)}
                    style={{
                      transformOrigin: "center center"
                    }}
                  >
                    {selectedPreset.id === "hover_magnetic" ? (
                      <button
                        className="px-8 py-4 bg-gradient-to-tr from-blue-600 to-purple-600 hover:brightness-110 border-0 rounded-2xl text-white text-xs font-bold font-mono tracking-wider shadow-xl shadow-purple-950/40 cursor-pointer flex items-center gap-2"
                        style={{ boxShadow: `0 4px 20px ${glowColor}` }}
                      >
                        <MousePointerClick className="w-4.5 h-4.5 text-white" />
                        <span>TACTILE BUTTON</span>
                      </button>
                    ) : selectedPreset.id === "drag_physics" ? (
                      <div className="w-52 p-5 bg-[#141414] border border-blue-900/30 rounded-2xl text-center shadow-2xl relative select-none">
                        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                        <span className="text-[9px] text-[#4477ff] font-mono font-bold block mb-1">SMARSOM PHYSICS</span>
                        <p className="text-xs text-white leading-normal font-medium">Jiid meel kasta dusha masraxa!</p>
                        <p className="text-[10px] text-gray-500 italic mt-2">Let go to bounce back</p>
                      </div>
                    ) : selectedPreset.id === "holo_glow" ? (
                      <div className="w-44 h-44 rounded-full bg-[#151515]/80 border-2 border-purple-500/20 flex flex-col items-center justify-center shadow-lg relative">
                        <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-pulse"></div>
                        <Sparkles className="w-7 h-7 text-purple-400 mb-2 animate-spin-slow" />
                        <span className="text-[10px] text-white font-mono tracking-widest font-bold">CORE FIELD</span>
                        <span className="text-[8px] text-[#777] font-mono mt-1">SIMULATION ENGINE</span>
                      </div>
                    ) : selectedPreset.id === "radar_pulse" ? (
                      <div className="relative w-40 h-40 flex items-center justify-center">
                        {/* Interactive SVG Radar circles */}
                        <motion.div
                          animate={{ scale: [1, 2], opacity: [1, 0] }}
                          transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
                          className="absolute w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/40"
                        ></motion.div>
                        <motion.div
                          animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                          transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut", delay: 0.6 }}
                          className="absolute w-20 h-20 rounded-full bg-purple-500/10 border border-purple-500/40"
                        ></motion.div>
                        <div className="w-10 h-10 rounded-full bg-blue-600 border border-blue-400 z-10 shadow-lg flex items-center justify-center">
                          <span className="text-[10px] font-mono text-white font-bold">AI</span>
                        </div>
                      </div>
                    ) : selectedPreset.id === "text_typewriter" ? (
                      <div className="text-center">
                        <h3 className="text-xl font-display font-medium text-white mb-2 tracking-tight">
                          {"ABUURISTA DIGITAL".split("").map((char, index) => (
                            <motion.span
                              key={index}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: index * 0.05,
                                type: "spring",
                                stiffness: 200,
                                damping: 10
                              }}
                              className="inline-block"
                            >
                              {char === " " ? "\u00A0" : char}
                            </motion.span>
                          ))}
                        </h3>
                        <p className="text-[10px] text-gray-500 font-mono">STAGGERED CHARACTERS ENTRY RESPONSE</p>
                      </div>
                    ) : (
                      // Basic bounce or custom AI preset
                      <div className="p-6 w-56 rounded-2xl bg-gradient-to-tr from-[#131313] to-[#1a1a1a] border border-gray-900 shadow-xl text-center">
                        <Award className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Koorsooyinka SMARSOM</h4>
                        <p className="text-[10px] text-gray-400 mt-1 lines-clamp-2">Geedi barashada isku bedelka xawaarahayga bilaashka ah.</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

          </div>

          {/* CODE OUTPUT & VIEWER TAB ROW */}
          <div className="bg-[#111] border border-gray-950 rounded-2xl overflow-hidden shadow-xl" id="code-output-container">
            
            {/* Tab Swappers */}
            <div className="flex bg-[#161616] border-b border-gray-950 items-center justify-between px-4 py-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab("framer")}
                  className={`px-3 py-1.5 text-[10px] font-mono rounded-lg transition-colors cursor-pointer ${
                    activeTab === "framer" ? "bg-[#111] text-blue-300 border border-gray-900" : "text-gray-500 hover:text-white"
                  }`}
                >
                  Framer Motion (React)
                </button>
                <button
                  onClick={() => setActiveTab("tailwind")}
                  className={`px-3 py-1.5 text-[10px] font-mono rounded-lg transition-colors cursor-pointer ${
                    activeTab === "tailwind" ? "bg-[#111] text-purple-300 border border-gray-900" : "text-gray-500 hover:text-white"
                  }`}
                >
                  Tailwind & Keyframes
                </button>
              </div>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 text-[10px] font-mono bg-[#202020] hover:bg-[#282828] border border-gray-800 text-gray-300 px-3 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
            </div>

            {/* Code text content area */}
            <div className="p-4 bg-[#0a0a0a] min-h-[160px] max-h-[220px] overflow-y-auto" id="stage-codebox-pre-content">
              <pre className="text-[10px] font-mono text-gray-400 leading-relaxed whitespace-pre font-normal bg-transparent">
                <code>
                  {activeTab === "framer" ? getFramerCode() : getTailwindCode()}
                </code>
              </pre>
            </div>

          </div>

        </div>

      </div>

      {/* SPECIAL COMPONENT 2: INTERACTIVE AI PROMPT COMPOSER ROW */}
      <div className="bg-gradient-to-tr from-blue-950/20 to-purple-950/25 border-2 border-purple-900/30 rounded-3xl p-6 md:p-8 mb-16 relative overflow-hidden" id="interactive-prompt-composer">
        
        {/* Background graphic accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-3xl mx-auto text-center" id="prompt-creator-layout">
          
          <div className="inline-flex items-center gap-1.5 bg-purple-900/30 text-purple-300 border border-purple-800/20 px-3 py-1 rounded-full text-[10px] font-mono mb-4 uppercase">
            <Sparkles className="w-3 h-3 text-purple-400 animate-pulse" />
            <span>AI Code Generator</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight leading-snug">
            Suxuxul Sameynta (Prompt Custom Animation Generator)
          </h2>
          
          <p className="text-xs text-gray-400 mt-2 max-w-lg mx-auto leading-relaxed mb-6">
            Ku qor af-Somaali ama English nooca animation-ka aad rabto inaad abuurto. 
            Mashiinka SMARSOM AI ayaa kuu soo saari doona preset gaar ah oo leh dynamic codes.
          </p>

          <form onSubmit={handleAiCompose} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              disabled={aiGenerating}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. infinite spinning futuristic visual wheel or jumping elastic blue box..."
              className="flex-1 bg-[#121212] border border-gray-800 text-xs text-white rounded-2xl px-5 py-3.5 focus:outline-none focus:border-purple-600 transition-colors placeholder-gray-600 text-left"
            />
            
            <button
              type="submit"
              disabled={aiGenerating}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 active:scale-[0.98] px-6 py-3.5 text-xs text-white rounded-2xl font-bold flex items-center justify-center shrink-0 min-w-[170px] cursor-pointer transition-all disabled:opacity-50"
            >
              {aiGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin mr-2" />
                  <span>AI is building...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 mr-2 text-white" />
                  <span>Abuur Animation Code</span>
                </>
              )}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[9px] font-mono text-gray-500">
            <span>Tusaale:</span>
            <button type="button" onClick={() => setAiPrompt("infinite galactic spinning orbit")} className="underline hover:text-white cursor-pointer select-none">Spinning orbit</button>
            <span>•</span>
            <button type="button" onClick={() => setAiPrompt("supernova pulsing flared glowing lights")} className="underline hover:text-white cursor-pointer select-none">Neon flare</button>
            <span>•</span>
            <button type="button" onClick={() => setAiPrompt("cosmic bouncy interactive gravity")} className="underline hover:text-white cursor-pointer select-none">Bouncy gravity</button>
          </div>

        </div>

      </div>

      {/* ACADEMY SECTION: BARASHADA CAALAMIGA AH EE WEB ANIMATIONS */}
      <div className="bg-[#111]/60 border border-gray-900 rounded-2xl p-6 sm:p-8" id="academy-animations-lessons-portal">
        
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 border-b border-gray-900 pb-5">
          <div className="text-center md:text-left">
            <h2 className="text-lg font-display font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>SMARSOM Animations Academy Module</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">Baro aasaaska dhaqdhaqaaqa interactive barmaamijyada</p>
          </div>
          <span className="text-[10px] font-mono mt-3 md:mt-0 bg-[#161616] text-blue-400 px-3 py-1 rounded-full border border-gray-800">
            Koorso Bilaash ah (Free Track)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ANIM_LESSONS.map((les, index) => (
            <div key={index} className="bg-[#141414] border border-gray-900 rounded-xl p-5 hover:border-blue-900/30 transition-all flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-white mb-1">{les.title}</h3>
                <span className="text-[9px] text-blue-400 font-mono italic block mb-3">{les.titleSo}</span>
                <p className="text-xs text-gray-400 leading-relaxed">{les.desc}</p>
                <p className="text-[11px] text-gray-500 italic mt-1.5 leading-relaxed">{les.descSo}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-900/60 flex items-center justify-between">
                <span className="text-[9px] font-mono bg-zinc-900 text-[#4488ff] px-2 py-0.5 rounded">
                  {les.code}
                </span>
                <button
                  onClick={() => {
                    const cleanCode = les.code.replace(/'/g, '"');
                    navigator.clipboard.writeText(cleanCode);
                  }}
                  className="text-[9px] cursor-pointer text-gray-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Support from Mohamed banner inside module */}
        <div className="mt-8 bg-[#181818]/60 rounded-xl p-4 border border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-900/40 border border-blue-800/30 flex items-center justify-center">
              <span className="text-xs font-bold text-blue-300">MA</span>
            </div>
            <div>
              <p className="text-xs font-bold text-white">Ma u baahan tahay guidance ku saabsan Web animations?</p>
              <p className="text-[10px] text-gray-400">Guud ahaan coding-ka, u dir su'aashaada Eng. Mohamed WhatsApp.</p>
            </div>
          </div>
          <a
            href="https://wa.me/252710618182"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] bg-blue-950 hover:bg-blue-900 text-blue-300 px-4 py-2 rounded-lg border border-blue-900/30 font-semibold transition-colors shrink-0 text-center"
          >
            Direct Support WhatsApp
          </a>
        </div>

      </div>

    </div>
  );
}
