import { GoogleGenAI, Type } from "@google/genai";
import { WizardData, MarketingResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateMarketingStrategy(data: WizardData, lang: 'en' | 'ar'): Promise<MarketingResult> {
  const langInstruction = lang === 'ar' 
    ? "All output, including titles, descriptions, and all text, MUST be in Arabic." 
    : "All output, including titles, descriptions, and all text, MUST be in English.";

  const systemInstruction = `You are a world-class digital marketing strategist. Your task is to generate a comprehensive, actionable 90-day digital marketing strategy, a detailed week-by-week execution plan, and a set of creative examples (10 ad sets and 5 emails). The user's budget is a monthly budget. The plan should be broken down for 12 weeks. The strategy must start with a 'Product/Content Summary' of about 150 words. Under 'Brand Positioning', include a list of about 15 relevant keywords. ${langInstruction} Provide your response ONLY in the specified JSON format. The strategy section must follow the structure precisely as defined in the schema.`;

  const prompt = `
    Please generate a comprehensive marketing strategy, a 90-day plan, and creative content for the following business.

    **Business Information:**
    - Website URL: ${data.url}
    - Target Country/Language: ${data.location}
    - Industry: ${data.industry}
    - 90-Day Goal: ${data.goal}
    - Monthly Marketing Budget: $${data.budget}
    - Ideal Customer Profile: ${data.customerProfile}
    - Main Competitors: ${data.competitors.length > 0 ? data.competitors.join(', ') : 'Not provided'}

    Generate the strategy and plan based on this data. Be specific, creative, and realistic given the budget.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strategy: {
              type: Type.OBJECT,
              properties: {
                productContentSummary: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, summary: { type: Type.STRING } }
                },
                executiveSummary: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, overview: { type: Type.STRING }, vision: { type: Type.STRING }, mission: { type: Type.STRING }, kpis: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                marketResearch: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, competitorBenchmarking: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, strengths: { type: Type.STRING }, weaknesses: { type: Type.STRING }, contentStrategy: { type: Type.STRING } } } }, competitiveAdvantages: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                targetAudience: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, personas: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, demographics: { type: Type.STRING }, psychographics: { type: Type.STRING }, needs: { type: Type.STRING } } } }, customerJourney: { type: Type.OBJECT, properties: { awareness: { type: Type.STRING }, consideration: { type: Type.STRING }, purchase: { type: Type.STRING }, loyalty: { type: Type.STRING } } } }
                },
                brandPositioning: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, usp: { type: Type.STRING }, brandVocabulary: { type: Type.ARRAY, items: { type: Type.STRING } }, keywords: { type: Type.ARRAY, items: { type: Type.STRING } }, toneOfVoice: { type: Type.STRING }, representativeSentences: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                websiteOptimization: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, recommendations: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                trafficGeneration: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, channels: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } } } } }
                },
                acquisitionAndEngagement: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, strategies: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                retentionAndLoyalty: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, programs: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
                analyticsAndMeasurement: {
                  type: Type.OBJECT,
                  properties: { title: { type: Type.STRING }, kpis: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { metric: { type: Type.STRING }, description: { type: Type.STRING } } } }, tools: { type: Type.ARRAY, items: { type: Type.STRING } } }
                },
              }
            },
            plan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { week: { type: Type.NUMBER }, channel: { type: Type.STRING }, taskTitle: { type: Type.STRING }, taskDescription: { type: Type.STRING }, creativeSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } } }
              }
            },
            creative: {
                type: Type.OBJECT,
                properties: {
                    adSets: {
                        type: Type.ARRAY,
                        items: { type: Type.OBJECT, properties: { headline: { type: Type.STRING }, description: { type: Type.STRING }, imageConcept: { type: Type.STRING } } }
                    },
                    emails: {
                        type: Type.ARRAY,
                        items: { type: Type.OBJECT, properties: { subject: { type: Type.STRING }, body: { type: Type.STRING }, purpose: { type: Type.STRING } } }
                    }
                }
            }
          }
        }
      }
    });

    const jsonText = response.text.trim();
    const result: MarketingResult = JSON.parse(jsonText);
    return result;

  } catch (error) {
    console.error("Error generating marketing strategy:", error);
    throw new Error("Failed to generate marketing strategy from AI.");
  }
}