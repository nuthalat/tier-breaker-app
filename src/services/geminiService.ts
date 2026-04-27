import { GoogleGenAI, Type } from "@google/genai";
import { DecisionAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeDecision(decision: string): Promise<DecisionAnalysis> {
  const prompt = `Analyze the following decision: "${decision}". 
  Provide a comprehensive analysis including:
  1. A list of Pros and Cons.
  2. If the decision involves comparing two or more distinct options (e.g., "A vs B", "Stay vs Go"), provide a comparison table structure.
  3. A SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).
  4. A final recommendation (the "Tie Breaker") with reasoning.

  Be objective, insightful, and helpful.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prosCons: {
            type: Type.OBJECT,
            properties: {
              pros: { type: Type.ARRAY, items: { type: Type.STRING } },
              cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["pros", "cons"],
          },
          comparison: {
            type: Type.OBJECT,
            properties: {
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              criteria: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    values: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["name", "values"],
                },
              },
            },
            required: ["options", "criteria"],
          },
          swot: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["strengths", "weaknesses", "opportunities", "threats"],
          },
          tieBreaker: {
            type: Type.OBJECT,
            properties: {
              recommendation: { type: Type.STRING },
              reasoning: { type: Type.STRING },
            },
            required: ["recommendation", "reasoning"],
          },
        },
        required: ["prosCons", "swot", "tieBreaker"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as DecisionAnalysis;
}
