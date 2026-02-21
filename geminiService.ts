
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, EngagementData } from "../types";

// Fix: Removed non-null assertion to align with coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisResultSchema = {
    type: Type.OBJECT,
    properties: {
        summaryStatistics: {
            type: Type.OBJECT,
            properties: {
                avgEngagement: { type: Type.STRING, description: 'Simulated average engagement rate as a percentage string, e.g., "6.12%".' },
                totalLikes: { type: Type.INTEGER, description: 'Sum of likes across all posts.' },
                totalComments: { type: Type.INTEGER, description: 'Sum of comments across all posts.' },
                avgViewsPost: { type: Type.INTEGER, description: 'Simulated average views per post.' },
                conversionRate: { type: Type.STRING, description: 'Simulated conversion rate as a percentage string, e.g., "2.0%".' },
                totalReach: { type: Type.INTEGER, description: 'Simulated total reach across all posts.' },
            },
            required: ['avgEngagement', 'totalLikes', 'totalComments', 'avgViewsPost', 'conversionRate', 'totalReach']
        },
        postEngagements: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    postNumber: { type: Type.INTEGER, description: 'The sequential number of the post, from 1 to 12 (most recent).' },
                    likes: { type: Type.INTEGER, description: 'Simulated number of likes.' },
                    comments: { type: Type.INTEGER, description: 'Simulated number of comments.' },
                    shares: { type: Type.INTEGER, description: 'Simulated number of shares.' },
                    saves: { type: Type.INTEGER, description: 'Simulated number of saves.' },
                },
                required: ['postNumber', 'likes', 'comments', 'shares', 'saves'],
            },
        },
    },
    required: ['summaryStatistics', 'postEngagements'],
};

export const generateEngagementData = async (handle: string): Promise<AnalysisResult> => {
  const prompt = `
    Create a simulated but realistic Instagram engagement analysis for an account like "@${handle}".
    The analysis should include two parts: a summary of overall statistics and a detailed breakdown for the last 12 posts.
    The numbers should be plausible for the type of account "@${handle}" is likely to be (e.g., influencer, brand, personal).
    
    Return the data in a single JSON object with two keys: "summaryStatistics" and "postEngagements".
    
    1.  "summaryStatistics": An object containing overall metrics.
    2.  "postEngagements": An array of 12 objects, one for each recent post (postNumber 1 to 12).
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: analysisResultSchema,
        },
    });

    const jsonText = response.text.trim();
    const sanitizedJsonText = jsonText.replace(/^```json\s*|```\s*$/g, '');
    const data = JSON.parse(sanitizedJsonText);
    
    const chartData = (data.postEngagements || []).sort((a: EngagementData, b: EngagementData) => a.postNumber - b.postNumber);
    
    return {
        summaryData: data.summaryStatistics,
        chartData: chartData,
    };

  } catch (error) {
    console.error("Error generating engagement data with Gemini:", error);
    throw new Error("Failed to parse engagement data from AI response.");
  }
};