import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Proxy endpoint for Gemini
  app.post("/api/audit", async (req, res) => {
    try {
      // Prioritize the user-provided API key from the request if it exists, otherwise use the system's built-in key
      const apiKey = req.body.apiKey || process.env.GEMINI_API_KEY;
      
      if (!apiKey) {
        return res.status(400).json({ error: "No API key provided. Set up GEMINI_API_KEY or provide one." });
      }

      const { url, crawlData, model, systemInstruction, jsonTemplate } = req.body;
      
      const ai = new GoogleGenAI({ apiKey: apiKey });

      const prompt = `
        Generate a complete JSON website audit report for: ${url}
        
        You must strictly follow the system instructions provided.
        
        Here is the confirmed technical data from PageSpeed Insights (use this as FACT):
        ${JSON.stringify(crawlData)}
        
        Instructions:
        1. Use the 'crawlData' for all technical scores (Performance, SEO, Accessibility), Web Vitals (LCP, CLS), and detected tech issues.
        2. Use the 'googleSearch' tool to find the business profile, competitors, content details, and social presence.
        3. Calculate the ROI Analysis based on the performance score gaps.
        4. Ensure the output strictly follows the JSON structure below.
        
        REQUIRED JSON STRUCTURE:
        ${jsonTemplate}
      `;

      const response = await ai.models.generateContent({
        model: model || 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          tools: [{ googleSearch: {} }]
        }
      });

      let text = response.text;
      if (!text) throw new Error("AI successfully processed the request but returned no text.");

      const start = text.indexOf('{');
      const end = text.lastIndexOf('}');
      if (start !== -1 && end !== -1) {
        text = text.substring(start, end + 1);
      }

      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || null;

      res.json({ text, groundingChunks });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate audit report" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
