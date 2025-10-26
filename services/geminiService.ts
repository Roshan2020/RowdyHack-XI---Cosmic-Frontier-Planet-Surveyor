
import { GoogleGenAI, Type } from "@google/genai";
import type { Planet, SurvivabilityReport } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const planetSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "A unique and thematic name for the planet, fitting a space western theme (e.g., 'Red Rock Gulch', 'Tumbleweed Prime')." },
    description: { type: Type.STRING, description: "A one-paragraph, evocative description of the planet's landscape, climate, and key features." },
    galaxy: { type: Type.STRING, description: "The name of the galaxy where the planet is located." },
    starSystem: { type: Type.STRING, description: "The name of the star system." },
    moons: { type: Type.INTEGER, description: "The number of moons orbiting the planet." },
    temperature: {
      type: Type.OBJECT,
      properties: {
        min: { type: Type.NUMBER, description: "Minimum surface temperature in Celsius." },
        max: { type: Type.NUMBER, description: "Maximum surface temperature in Celsius." },
        average: { type: Type.NUMBER, description: "Average surface temperature in Celsius." },
      },
      required: ["min", "max", "average"],
    },
    gravity: { type: Type.NUMBER, description: "Surface gravity in Gs (Earth standard gravity)." },
    atmosphere: {
      type: Type.OBJECT,
      properties: {
        composition: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              gas: { type: Type.STRING },
              percentage: { type: Type.NUMBER },
            },
            required: ["gas", "percentage"],
          },
        },
        pressure: { type: Type.NUMBER, description: "Atmospheric pressure in Earth atmospheres (atm)." },
      },
      required: ["composition", "pressure"],
    },
    waterPercentage: { type: Type.NUMBER, description: "Percentage of the planet's surface covered by liquid water." },
    radiationLevel: { type: Type.STRING, description: "Ambient radiation level (e.g., Low, Moderate, High, Extreme)." },
  },
  required: ["name", "description", "galaxy", "starSystem", "moons", "temperature", "gravity", "atmosphere", "waterPercentage", "radiationLevel"],
};

const survivabilitySchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            organismName: { type: Type.STRING },
            overallScore: { type: Type.INTEGER, description: "Overall survivability score from 0 (impossible) to 100 (ideal)." },
            reasoning: { type: Type.STRING, description: "A brief explanation for the survivability score." },
            factors: {
                type: Type.OBJECT,
                properties: {
                    temperature: { type: Type.INTEGER, description: "Survivability score (0-100) based on temperature." },
                    atmosphere: { type: Type.INTEGER, description: "Survivability score (0-100) based on atmosphere." },
                    gravity: { type: Type.INTEGER, description: "Survivability score (0-100) based on gravity." },
                    water: { type: Type.INTEGER, description: "Survivability score (0-100) based on water availability." },
                    radiation: { type: Type.INTEGER, description: "Survivability score (0-100) based on radiation levels." },
                },
                required: ["temperature", "atmosphere", "gravity", "water", "radiation"]
            }
        },
        required: ["organismName", "overallScore", "reasoning", "factors"]
    }
};

export const generatePlanetDetails = async (): Promise<Planet> => {
  const prompt = `Generate a detailed profile for a fictional exoplanet with a gritty space western/cowboy theme. The planet should feel like a frontier world. Provide the data in the specified JSON format.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: planetSchema,
    }
  });

  const text = response.text.trim();
  return JSON.parse(text) as Planet;
};

export const generatePlanetImage = async (planet: Planet): Promise<string> => {
    const prompt = `A stunning, high-resolution, photorealistic image of the exoplanet named '${planet.name}'. Description: ${planet.description}. The style should be like a cinematic shot from a gritty space western film, emphasizing vast, dusty landscapes and a harsh sun or strange alien sky.`;

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
};

export const analyzeSurvivability = async (planet: Planet, organisms: string[]): Promise<SurvivabilityReport[]> => {
    const prompt = `Given the following planet data: ${JSON.stringify(planet, null, 2)}. 
    Analyze the long-term survivability for the following organisms without advanced technology (e.g., spacesuits, habitats): ${organisms.join(', ')}.
    Return the analysis as an array of JSON objects with the specified schema. The scores should be on a scale of 0 to 100. Be realistic in your assessment.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: survivabilitySchema,
        }
    });

    const text = response.text.trim();
    return JSON.parse(text) as SurvivabilityReport[];
};
