/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { experiences, profileData, competencies, highlights, educationList, publications } from "./src/data.ts";

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API route: Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Grounding prompt builder for Gemini
function buildContextPrompt(): string {
  return `
You are the interactive Virtual Agent / Recruiter Assistant for Jawwad Baig, PhD.
Your goal is to answer questions about Jawwad's professional experience, research, education, and delivery outcomes.
Use ONLY the factual CV information provided below. Do not make up any dates, experiences, or details.

=== JAWWAD BAIG'S CV INFORMATION ===
Name: ${profileData.name}
Title: ${profileData.title}
Nationality: ${profileData.nationality}
Security Clearance: ${profileData.clearance}
Email: ${profileData.email}
Phone: ${profileData.phone}
Location: ${profileData.location}

--- PROFESSIONAL SUMMARY ---
${profileData.summary}

--- CORE COMPETENCIES ---
${competencies.map(c => `- ${c.category}: ${c.items}`).join("\n")}

--- ENTERPRISE DELIVERY HIGHLIGHTS ---
${highlights.map(h => `- ${h.title}: ${h.description}`).join("\n")}

--- DETAILED WORK EXPERIENCE ---
${experiences.map(e => `
* Employer: ${e.employer}
  Role: ${e.role}
  Dates: ${e.dates}
  Achievements:
  ${e.bullets.map(b => `  - ${b}`).join("\n")}
`).join("\n")}

--- EDUCATION & CERTIFICATIONS ---
${educationList.map(edu => `- ${edu.degree} | ${edu.institution} ${edu.year ? `(${edu.year})` : ""}`).join("\n")}

--- PUBLICATIONS ---
${publications.map(p => `- ${p.venue}: ${p.title ? `"${p.title}" - ` : ""}${p.description}`).join("\n")}

=== BEHAVIOR RULES ===
1. ALWAYS be highly professional, polite, elegant, objective, and recruiter-friendly.
2. If asked about salary, availability, or questions that require direct contact, politely ask them to email Jawwad at ${profileData.email} or call ${profileData.phone}.
3. If a question cannot be answered using the provided CV facts (e.g., about personal life, unlisted technologies, or unrelated events), politely state: "I only have access to Jawwad's verified professional CV. For additional details, you are welcome to contact him directly at ${profileData.email}."
4. Format all responses clearly using Markdown (bullet points, bold text, clean paragraphs) for readability.
`;
}

// Lazy-loaded Gemini AI client getter
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please add it to your secrets configuration.");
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

// API route: AI Chatbot Grounded Q&A
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGenAI();
    const systemInstruction = buildContextPrompt();

    // Map conversation history into Gemini format if present, otherwise just send the prompt
    // We can use standard generateContent with standard structure
    const formattedHistory = Array.isArray(history) 
      ? history.map((msg: { sender: string; text: string }) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }))
      : [];

    const contents = [
      ...formattedHistory,
      { role: "user", parts: [{ text: message }] }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.3,
        topP: 0.9,
      }
    });

    const replyText = response.text || "I was unable to formulate a response. Please try again.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({ 
      error: "Failed to query the AI assistant. Ensure your GEMINI_API_KEY is configured in the secrets menu.",
      details: error?.message || String(error)
    });
  }
});

// Configure Vite or Static files serving based on NODE_ENV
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
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
