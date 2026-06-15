/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy init of GoogleGenAI client to avoid crash if env is missing on startup
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API endpoint to generate a tile texture using Gemini API
app.post("/api/generate-texture", async (req, res) => {
  try {
    const { prompt, presetStyle } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    // Check if the user has an API Key
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({
        error: "GEMINI_API_KEY is not configured.",
        isConfigError: true,
      });
    }

    const client = getAIClient();
    
    // Combine prompt and style keywords to guarantee high-quality tile textures
    // Hand-drawn pixel art, seamless flat 2D tile style, top-down game view, clean borders
    let fullPrompt = `A high-quality 2D texture tile matching description: "${prompt}". `;
    if (presetStyle === "pixel") {
      fullPrompt += "Retro seamless 16-bit pixel-art game tile texture, vibrant flat colors, top-down perspective, grid-aligned, high contract pixel boundaries, classic RPG sprite style.";
    } else if (presetStyle === "painterly") {
      fullPrompt += "Beautiful hand-painted stylized game texture, seamless fantasy design, digital painting, rich diffuse map, artistic brushstrokes, direct overhead light.";
    } else if (presetStyle === "cyberpunk") {
      fullPrompt += "Sci-fi cyberpunk mechanical steel floor tiling texture, seamless, glowing holographic circuit details, high contrast, top-down HUD futuristic sprite.";
    } else if (presetStyle === "clay") {
      fullPrompt += "Chibi cute smooth plastic clay render game asset, clean bevels, flat colors, seamless cartoon top-down overworld block, isometric soft studio lighting.";
    } else {
      fullPrompt += "Seamless flat game design texture tile, top-down direct overhead ortho light, solid details, clear edge definitions.";
    }

    console.log(`[TileWeaver Backend] Generating tile texture with prompt: "${fullPrompt}"`);

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          { text: fullPrompt },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let foundImage = null;
    if (response?.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          foundImage = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!foundImage) {
      return res.status(500).json({
        error: "No image content returned from Gemini API. Try another style or prompt.",
      });
    }

    res.json({ imageUrl: foundImage, fullPromptDescription: fullPrompt });
  } catch (error: any) {
    console.error("[TileWeaver API Error]:", error);
    res.status(500).json({
      error: error?.message || "An unexpected error occurred during AI image generation.",
    });
  }
});

// Setup dev vs production servers
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[TileWeaver Server] Running on http://localhost:${PORT} (${process.env.NODE_ENV || "development"} mode)`);
  });
}

startServer();
