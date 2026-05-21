import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key.includes("MY_GEMINI_API_KEY")) {
    console.warn("WARNING: GEMINI_API_KEY is not configured or uses placeholder. Falling back to intelligent Somali simulation engine.");
    return null;
  }
  if (!aiClient) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI:", err);
      return null;
    }
  }
  return aiClient;
}

// REST API endpoints

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// Interactive Somali & Global AI Assistant Chat
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, userMessage } = req.body;
  if (!userMessage) {
    return res.status(400).json({ error: "Missing userMessage parameter." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Elegant fallback Somali-English engine
    let reply = "";
    const promptLower = userMessage.toLowerCase();
    
    if (promptLower.includes("mohamed") || promptLower.includes("abdi") || promptLower.includes("mohamood")) {
      reply = "Eng. Mohamed Muhammad Abdi waa horseedka farsamada gacanta iyo AI ee SMARSOM. Waxaad kala xiriiri kartaa taleefanka +252710618182 ama WhatsApp si aad u hesho talooyin ku saabsan barashada dhoofinta software-ka, website building, iyo digital services. Isaga ayaa ah hogaamiyaha dhiirigeliya dhalinyarada Soomaaliyeed!";
    } else if (promptLower.includes("video") || promptLower.includes("shorts") || promptLower.includes("tiktok")) {
      reply = "Haa! SMARSOM AI Video Generator wuxuu kuu sahlayaa inaad abuurto script-ka fiidiyowyada viral-ka ee TikTok iyo YouTube Shorts. Waxaad dooran kartaa saamaynta codadka, narrations ee Somali iyo English, iyo images-ka ku habboon barnaamijkaaga. Isku day dashboard-ka Video Generator!";
    } else if (promptLower.includes("barasho") || promptLower.includes("course") || promptLower.includes("academy") || promptLower.includes("html") || promptLower.includes("coding")) {
      reply = "Dugsi SMARSOM Academy wuxuu bixiyaa koorsooyin barasho oo bilaash ah oo ku saabsan HTML, CSS, JavaScript, Prompts AI Engineering, iyo Video Editing. Waxaad baran kartaa adigoo isticmaalaya Somali tutorials, marka aad dhameyso waxaad helaysaa shahaado (certificate)!" ;
    } else {
      reply = "Ku soo dhowow SMARSOM AI! Waxaan ahay caawiyahaaga gaarka ah ee arrimaha Teknoolojiyada iyo AI. Waxaan kaa caawin karaa:\n\n1. Abuurista Script-ka Videos-ka (Somali & English)\n2. Barashada Koorsooyinka Tech-ga\n3. Macluumaadka ku saabsan aaladaha AI ee ugu caansan\n4. Adeegga Freelancing ee dhalinyarada Soomaaliyeed.\n\nFadlan ii sheeg su'aashaada, ama igala hadal mustaqbalka AI Soomaaliya!";
    }
    
    return res.json({ text: reply, simulated: true });
  }

  try {
    // Format memory for system instruction
    const systemInstruction = 
      "You are the official SMARSOM AI Somali-adapted Assistant. " +
      "You are dedicated to helping Somali and international tech enthusiasts with AI tools, Coding, Web development, Video editing, and Digital systems. " +
      "If the user asks about Eng. Mohamed Muhammad Abdi, heavily feature him as the prime Digital Instructor and Tech Leader at SMARSOM, reachable at +252710618182 or via WhatsApp. " +
      "Always communicate in a powerful, premium, highly helpful mixture of professional Somali (Maay or Maxaatiri) and English. Be highly encouraging about Somali youth entering technology!";

    // Prepare contents array
    const chatContents = [];
    if (messages && Array.isArray(messages)) {
      // Build a rolling conversation from up to last 10 exchanges
      const slice = messages.slice(-10);
      for (const msg of slice) {
        chatContents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }]
        });
      }
    }
    
    // Add current user prompt
    chatContents.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "No response generated." });
  } catch (error: any) {
    console.error("Gemini API Error in /api/gemini/chat:", error);
    res.status(500).json({ error: error?.message || "Internal server error." });
  }
});

// AI Video Script & Narration generator
app.post("/api/gemini/generate-script", async (req, res) => {
  const { prompt, voiceName, videoRatio } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt parameter." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Return a pristine Somali simulation script
    const title = `${prompt.length > 25 ? prompt.substring(0, 25) + "..." : prompt} - Viral Script`;
    const script = `[Horudhac Cod Farxad Leh]\nMa ogtahay in mustaqbalka ${prompt} uu hadda bilaawday? Haa, aduunku si xawli ah ayuu isu bedelayaa!\n\n[Muuqaal 1]\nTiknoolajiyadu waxay noo suurtogelisay inaan gacanteena ku samayno wax kasta oonu doonayno. Baro farsamada, kordhi aqoontaada!\n\n[Gabagabo]\nKala xiriir Mohamed Muhammad Abdi taleefanka +252710618182 si aad u bilowdo barashada maanta. SMARSOM adiga ayuu kuu dhisay!`;
    const storyboard = [
      {
        scene: 1,
        description: "A fast-paced futuristic viewport showcasing digital glowing networks of servers over the silhouette of Mogadishu, highly detailed 4k cinematic standard",
        audio: "Futuristic ambient background music fades in. Voiceover begins with high energy."
      },
      {
        scene: 2,
        description: "A young Somali coder typing HTML / React code intensely with neon cyan lighting reflecting on his glasses, code flying on screen",
        audio: "The narration explains: 'Digital skills are the currency of tomorrow. Act now!'"
      },
      {
        scene: 3,
        description: "Professional profile photo representation of Mohamed Muhammad Abdi with verified checkmark and glowing WhatsApp button overlay (+252710618182)",
        audio: "Closing call-to-action: 'Join SMARSOM Academy or reach out directly to begin your tech career.'"
      }
    ];

    return res.json({
      title,
      script,
      storyboard,
      simulated: true
    });
  }

  try {
    const systemInstruction = 
      "You are a viral AI Video Generator scriptwriter for SMARSOM. " +
      "The user will provide a topic or prompt, and you must structure a highly engaging TikTok, YouTube Shorts, or Facebook Reels script. " +
      "The script must be in a vibrant mix of Somali and English, tailored for maximum virality and educational value. " +
      "Produce exact JSON output defined by the response schema.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a script and full multi-scene storyboard for this request: "${prompt}". Highlight Somali potential! Voice chosen: ${voiceName || "Kore"}. Framing ratio: ${videoRatio || "9:16"}.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Engaging viral title for the AI video"
            },
            script: {
              type: Type.STRING,
              description: "Full consecutive voiceover script in Somali with brackets indicating emotional sound effects or vocal tones"
            },
            storyboard: {
              type: Type.ARRAY,
              description: "Exact step-by-step visual scene breakdown, exactly 3 distinct scenes",
              items: {
                type: Type.OBJECT,
                properties: {
                  scene: { type: Type.INTEGER },
                  description: {
                    type: Type.STRING,
                    description: "High quality detailed cinematic image prompt description fit for an image creator like Leonardo or Midjourney"
                  },
                  audio: {
                    type: Type.STRING,
                    description: "Sound effect description or voice narration for this specific scene"
                  }
                },
                required: ["scene", "description", "audio"]
              }
            }
          },
          required: ["title", "script", "storyboard"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini API Error in generate-script:", error);
    res.status(500).json({ error: error?.message || "Failed to generate script." });
  }
});

// Setup Vite Dev server middleware in development; Static hosting in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode (Vite Middleware active)...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode (Serving static assets)...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SMARSOM Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
