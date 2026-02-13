
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  // Always use the process.env.API_KEY directly as required by guidelines
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Generates approximately 12 separate logos by performing multiple requests in parallel.
 * This ensures we get distinct image objects for the user to download individually.
 */
export const generateLogos = async (name: string, keywords: string, logoColor: string, bgColor: string): Promise<string[]> => {
  const ai = getAIClient();
  
  // We'll perform 4 parallel requests. Each request is asked to provide 3-4 variations.
  const generateBatch = async (batchId: number) => {
    const prompt = `Create 3 distinct, professional, and minimalist high-quality logo variations for a brand named "${name}". 
    Variation set #${batchId}.
    The brand is related to: ${keywords}. 
    The logo elements/typography should primarily use the color: ${logoColor}. 
    The background of the logo must be the solid color: ${bgColor}.
    Each variation must be a separate image part. Focus on unique symbols and elegant typography.`;
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      const urls: string[] = [];
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            urls.push(`data:image/png;base64,${part.inlineData.data}`);
          }
        }
      }
      return urls;
    } catch (error) {
      console.error(`Error in logo batch ${batchId}:`, error);
      return [];
    }
  };

  // Trigger 4 batches in parallel to aim for 12 logos (4 batches * ~3 logos)
  const results = await Promise.all([
    generateBatch(1),
    generateBatch(2),
    generateBatch(3),
    generateBatch(4)
  ]);

  const allLogos = results.flat();
  
  // If we got more than 12, trim it. If we got fewer, the UI will just show what we have.
  return allLogos.slice(0, 12);
};

export const generateTaglines = async (details: string): Promise<string[]> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 5 catchy, creative, and memorable taglines for a brand or product described as: ${details}. Keep them short and punchy.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error generating taglines:", error);
    return ["Innovation starts here", "Markova: Your Future", "Redefining Excellence"];
  }
};

export const generateDescription = async (details: string, imageBase64?: string): Promise<string> => {
  const ai = getAIClient();
  const parts: any[] = [{ text: `Generate a rich, professional, and compelling brand description for a company or product. Details provided: ${details}. Make it look elegant and high-end.` }];
  
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageBase64.split(',')[1] || imageBase64
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: { parts },
      config: {
          thinkingConfig: { thinkingBudget: 2000 }
      }
    });
    return response.text || "Failed to generate description.";
  } catch (error) {
    console.error("Error generating description:", error);
    throw error;
  }
};

export const generateVideo = async (image: string, prompt: string, aspectRatio: '16:9' | '9:16') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt || 'Animate this logo with a professional, cinematic sweep and elegant motion graphics.',
    image: {
      imageBytes: image.split(',')[1],
      mimeType: 'image/png',
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await videoResponse.blob();
  return URL.createObjectURL(blob);
};
