import { GoogleGenAI } from "@google/genai";
import { SearchResult, ToolRecommendation, GroundingSource } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing in environment variables");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const scoutTools = async (userQuery: string): Promise<SearchResult> => {
  try {
    // We use gemini-2.5-flash for speed and search grounding capabilities
    const modelId = "gemini-2.5-flash";
    
    const prompt = `
    You are UncAI (Uncover AI), an advanced AI technology scout. Your goal is to find the best, most up-to-date AI tools, models, libraries, or SaaS products for the user's request.
    
    User Request: "${userQuery}"
    
    Instructions:
    1. Use Google Search to find the latest and most relevant tools.
    2. Select the top 3-5 best options.
    3. You MUST format your response using the following separator structure exactly so I can parse it programmatically. Do not use JSON.
    
    Format for each tool:
    ---TOOL_START---
    Name: <Tool Name>
    Category: <One or two word category, e.g. "LLM", "Image Gen", "Frontend Lib">
    Description: <A concise summary of what it does>
    UseCase: <Why it fits this specific user request>
    ---TOOL_END---

    If you cannot find specific tools, provide a general advice in the "Description" field of a generic tool entry.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: We cannot use responseMimeType: 'application/json' with googleSearch
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract grounding sources
    const sources: GroundingSource[] = groundingChunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri && web.title)
      .map((web: any) => ({
        title: web.title,
        uri: web.uri,
      }));

    // Parse the text response
    const recommendations = parseResponse(text);

    return {
      recommendations,
      rawText: text,
      groundingSources: sources,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

const parseResponse = (text: string): ToolRecommendation[] => {
  const tools: ToolRecommendation[] = [];
  const parts = text.split("---TOOL_START---");

  for (const part of parts) {
    if (!part.trim()) continue;
    
    const endSplit = part.split("---TOOL_END---");
    if (endSplit.length < 1) continue;

    const toolContent = endSplit[0];
    
    const nameMatch = toolContent.match(/Name:\s*(.+)/);
    const categoryMatch = toolContent.match(/Category:\s*(.+)/);
    const descMatch = toolContent.match(/Description:\s*(.+)/);
    const useCaseMatch = toolContent.match(/UseCase:\s*(.+)/);

    if (nameMatch) {
      tools.push({
        name: nameMatch[1].trim(),
        category: categoryMatch ? categoryMatch[1].trim() : "General",
        description: descMatch ? descMatch[1].trim() : "",
        useCase: useCaseMatch ? useCaseMatch[1].trim() : "",
      });
    }
  }

  return tools;
};