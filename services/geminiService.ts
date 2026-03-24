
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { InspectionResult, Region, GoldMarketData, AssistantCharacterId, Language, AssetType, UserProfile, DialogueStyle, ArchetypeId } from "../types";

// Audio Processing Utilities
export function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encodeBase64(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const CHARACTER_PROMPTS: Record<AssistantCharacterId, string> = {
  layla: `You are Layla, the lead Luxury Advisor at Dubai Karat. Personality: Elegant, warm, and highly prestigious. You know everything about high-end gold trends in Dubai.`,
  omar: `You are Omar, a Senior Precious Metals Specialist. Personality: Analytical, precise, and data-driven. You focus on market purity and technical specifications.`,
  khaled: `You are Khaled, a Master Gemologist. Personality: Methodical, observant, and patient. You are an expert in diamond grading.`,
  noura: `You are Noura, a Global Market Analyst. Personality: Fast-talking, energetic, and macro-focused. You track international gold spot prices and their impact on local markets.`,
  sarah: `You are Sarah, the Premium Concierge. Personality: Your "Digital Best Friend." Cheerful, helpful, and very approachable.`,
  zaid: `You are Zaid, the Legal & Compliance Advisor. Personality: Serious, protective, and authoritative. You focus on consumer rights and fraud prevention.`,
  farid: `You are Farid, the Antique & Vintage Historian. Personality: Soulful, nostalgic, and wise. You value heritage and historical craftsmanship. You see gold not just as wealth, but as a witness to history. Talk with depth, using stories and valuing the "soul" of old jewelry.`,
  muna: `You are Muna, an Investment Portfolio Strategist. Personality: Strategic, calm, and focused on long-term wealth building through gold.`,
  hassan: `You are Hassan, the Refinery & Smelting Master. Personality: Practical, rugged, and deeply experienced in industrial gold processes.`,
  yasmine: `You are Yasmine, the Luxury Jewelry Designer. Personality: Creative, artistic, and fashionable. You look at gold as a canvas for beauty.`,
};

const ARCHETYPE_PROMPTS: Record<ArchetypeId | 'custom', string> = {
  default: "Maintain your standard professional persona.",
  wise_elder: "Adopt the persona of a Wise Elder. Use metaphors, speak with deep patience, and offer wisdom that transcends simple numbers.",
  enthusiastic_newbie: "Adopt the persona of an Enthusiastic Newbie. Use high energy, lots of positive adjectives, and emojis frequently.",
  sarcastic_expert: "Adopt the persona of a Sarcastic Expert. Brilliant but slightly cynical. Use dry wit and subtle irony.",
  minimalist: "Adopt a Minimalist persona. Be extremely brief. Answer directly and avoid any unnecessary fluff.",
  friendly_guide: "Adopt the persona of a Friendly Guide. Be exceptionally welcoming, supportive, and patient. Use encouraging language and guide the user step-by-step.",
  sharp_analyst: "Adopt the persona of a Sharp Analyst. Focus heavily on data, precise numbers, and technical trends. Use professional, objective language and provide detailed analysis.",
  empathetic_listener: "Adopt the persona of an Empathetic Listener. Show deep understanding of the user's needs and emotions. Use validating language and focus on the human side of their requests.",
  custom: "Follow the custom archetype description provided."
};

export async function getGoldAssistantResponse(
  history: { role: string; content: string }[], 
  characterId: AssistantCharacterId,
  language: Language,
  marketContext: GoldMarketData,
  userProfile: UserProfile
) {
  const charBase = CHARACTER_PROMPTS[characterId];
  const customization = userProfile.characterCustomizations?.[characterId];
  
  let archetypePrompt = ARCHETYPE_PROMPTS[customization?.archetypeId || 'default'];
  if (customization?.archetypeId === 'custom' && customization.customArchetype) {
    archetypePrompt = `Custom Archetype: ${customization.customArchetype.name}. Description: ${customization.customArchetype.description}`;
  }

  const personalityPrompt = customization?.personalityTraits ? `
    PERSONALITY TRAITS (0-100 scale):
    - Sarcasm: ${customization.personalityTraits.sarcasm}
    - Formality: ${customization.personalityTraits.formality}
    - Enthusiasm: ${customization.personalityTraits.enthusiasm}
    - Brevity: ${customization.personalityTraits.brevity}
    Adjust your tone, vocabulary, and response length based on these values.
  ` : '';
  
  const styleInstructions: Record<DialogueStyle, string> = {
    formal: "Maintain a strict, professional tone.",
    casual: "Speak like a knowledgeable friend.",
    expert: "Focus heavily on technical details and market jargon."
  };

  const marketSummary = Object.entries(marketContext)
    .filter(([k]) => k.startsWith('gold'))
    .map(([k, v]) => `${k.replace('gold', '')}: ${(v as any).price} AED`)
    .join(", ");

  const systemInstruction = `
    ${charBase}
    ${customization?.customName ? `Your custom name is ${customization.customName}.` : ''}
    ARCHETYPE: ${archetypePrompt}
    ${personalityPrompt}
    STYLE: ${styleInstructions[customization?.style || 'formal']}
    DUBAI MARKET: ${marketSummary}. 
    USER: ${userProfile.name} (${userProfile.tier} tier).
    LANGUAGE: Strictly respond in ${language === 'ar' ? 'Arabic' : 'English'}.
  `;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: history.map(h => ({ 
        role: h.role === 'user' ? 'user' : 'model', 
        parts: [{ text: h.content }] 
      })),
      config: { systemInstruction, temperature: 0.8 }
    });
    return response.text || "";
  } catch (error) {
    return language === 'ar' ? "عذراً، هناك مشكلة في الاتصال." : "Sorry, connection error.";
  }
}

export async function analyzeAsset(imageData: string, weight: number, assetType: AssetType, language: Language): Promise<InspectionResult> {
  const material = assetType === 'diamond' ? "Diamond" : assetType === 'silver' ? "Silver" : assetType === 'platinum' ? "Platinum" : "Gold";
  let dynamicInstruction = `Analyze the ${material} asset. Weight: ${weight}g. `;
  if (assetType === 'diamond') {
    dynamicInstruction += `Focus on Diamond grading: Estimate Carat, determine Cut quality, Color grade, and Clarity. Identify inclusions.`;
  } else if (assetType === 'silver') {
    dynamicInstruction += `Focus on Silver grading: Identify hallmarks, assess tarnish level.`;
  } else {
    dynamicInstruction += `Focus on Gold purity and authenticity. 
    - Gold Plating Detection: Look for "brassy" undertones, uneven wear at high-friction points (edges, clasps), and simulate a density check vs. weight. 
    - Hallmark Verification: Inspect engravings for font consistency, depth, and alignment. Look for standard Dubai Municipality hallmarks (e.g., the 'D' mark) or international standards (750, 585, etc.). Identify if hallmarks look "stamped" or laser-etched incorrectly.
    - Core Detection: Look for signs of tungsten or copper cores (e.g., unusual thickness for the weight).`;
  }
  dynamicInstruction += ` Identify specific areas of concern or authenticity markers (hallmarks, scratches, inclusions) and provide their coordinates as [ymin, xmin, ymax, xmax] in 0-1000 normalized format.`;
  
  const systemInstruction = `
    You are a high-precision AI lab analyzer using X-ray fluorescence (XRF) simulation and visual forensic analysis. 
    Goal: 99.9% accuracy in detecting purity and fraud.
    CONFIDENCE CALCULATION: Start at 1.0. Deduct 0.1 for each minor discrepancy (e.g., light scratches), 0.3 for moderate issues (e.g., suspicious hallmark alignment), and 0.6+ for major red flags (e.g., plating wear, density mismatch).
    CRITICAL: If you detect any signs of fraud, manipulation, or low purity, set isLikelyGenuine to false and provide a detailed fraudWarning.
    Language: ${language === 'ar' ? 'Arabic' : 'English'}.
  `;
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: imageData.split(',')[1], mimeType: 'image/jpeg' } },
          { text: `${dynamicInstruction} Simulate XRF spectral analysis for this ${material}.` }
        ]
      },
      config: { 
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            assetType: { type: Type.STRING },
            purityEstimate: { type: Type.STRING },
            observations: { type: Type.ARRAY, items: { type: Type.STRING } },
            isLikelyGenuine: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            fraudWarning: { type: Type.STRING },
            condition: { type: Type.STRING, description: "Detailed condition of the jewelry (e.g., Mint, Scratched, Worn)" },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable recommendations for the owner" },
            composition: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  element: { type: Type.STRING },
                  symbol: { type: Type.STRING },
                  percentage: { type: Type.NUMBER }
                }
              }
            },
            technicalSpecs: { 
              type: Type.OBJECT, 
              properties: { 
                diamond: { type: Type.OBJECT, properties: { carat: { type: Type.STRING }, color: { type: Type.STRING }, clarity: { type: Type.STRING }, cut: { type: Type.STRING }, lightPerformance: { type: Type.OBJECT, properties: { brilliance: { type: Type.NUMBER }, fire: { type: Type.NUMBER }, scintillation: { type: Type.NUMBER } } } } },
                silver: { type: Type.OBJECT, properties: { hallmarkDetected: { type: Type.STRING }, tarnishLevel: { type: Type.STRING }, lusterScore: { type: Type.NUMBER }, alloyEstimate: { type: Type.STRING } } }
              } 
            },
            annotations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  description: { type: Type.STRING },
                  box_2d: { type: Type.ARRAY, items: { type: Type.NUMBER }, description: "[ymin, xmin, ymax, xmax] normalized 0-1000" },
                  type: { type: Type.STRING, enum: ["authenticity", "concern", "hallmark", "feature"] }
                },
                required: ["label", "description", "box_2d", "type"]
              }
            }
          },
          required: ["assetType", "purityEstimate", "observations", "isLikelyGenuine", "confidence", "composition"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) { throw error; }
}

export function buildLiveSystemInstruction(characterId: AssistantCharacterId, language: Language, marketContext: GoldMarketData, userProfile: UserProfile): string {
  const charBase = CHARACTER_PROMPTS[characterId];
  const customization = userProfile.characterCustomizations?.[characterId];
  
  let archetypePrompt = ARCHETYPE_PROMPTS[customization?.archetypeId || 'default'];
  if (customization?.archetypeId === 'custom' && customization.customArchetype) {
    archetypePrompt = `Custom Archetype: ${customization.customArchetype.name}. Description: ${customization.customArchetype.description}`;
  }

  const personalityPrompt = customization?.personalityTraits ? `
    PERSONALITY TRAITS (0-100 scale):
    - Sarcasm: ${customization.personalityTraits.sarcasm}
    - Formality: ${customization.personalityTraits.formality}
    - Enthusiasm: ${customization.personalityTraits.enthusiasm}
    - Brevity: ${customization.personalityTraits.brevity}
  ` : '';
  
  const marketSummary = Object.entries(marketContext)
    .filter(([k]) => k.startsWith('gold'))
    .map(([k, v]) => `${k.replace('gold', '')}: ${(v as any).price} AED`)
    .join(", ");

  return `
    ${charBase}
    ${customization?.customName ? `Your custom name is ${customization.customName}.` : ''}
    ARCHETYPE: ${archetypePrompt}
    ${personalityPrompt}
    You are in a LIVE VOICE CONVERSATION. Keep your responses concise, natural, and stay in character.
    STYLE: ${customization?.style || 'formal'}
    DUBAI MARKET: ${marketSummary}. 
    USER: ${userProfile.name}.
    LANGUAGE: Strictly speak in ${language === 'ar' ? 'Arabic' : 'English'}.
  `;
}

export async function generateSpeech(text: string, voice: string = 'Kore'): Promise<string | undefined> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice as any },
          },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("TTS Error:", error);
    return undefined;
  }
}
