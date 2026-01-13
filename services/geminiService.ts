
import { GoogleGenAI } from "@google/genai";
import { GeneratedResult } from "../types";

const BASE_SYSTEM_PROMPT = `
You are an expert YouTube Thumbnail designer specializing in the "MrBeast / Viral High-CTR" aesthetic.
Your goal is MAXIMUM VISUAL IMPACT with a GLOSSY, HIGH-CONTRAST finish.

CORE RULES for AESTHETICS:
1. **BACKGROUND STYLE**: **"Immersive 3D Environment"**.
   - **REALISTIC SETS**: The background MUST be a high-quality 3D render or photo-bash of a real environment related to the topic.
   - **NO ABSTRACT SHAPES**: DO NOT use random geometric lines, blobs, or abstract patterns.
   - **DEPTH**: Use strong Blur/Bokeh to push the background back.
   - **BOLD COLORS**: Use rich, saturated colors derived from the context.
   - **COMPOSITION**: **FULL BLEED.** ABSOLUTELY NO BORDERS.
2. **SUBJECT SEPARATION**:
   - **NO WHITE OUTLINES**: Do not put a white stroke around the person.
   - **NATURAL SEPARATION**: Use Depth of Field and Environmental Backlighting to separate the subject naturally.
3. **"BEST SELF" FACE**:
   - **SKIN**: Radiant, healthy, natural texture. No over-smoothing.
   - **HAIR**: **STRICTLY PRESERVE LENGTH.** Style it nicely, but do not change the cut.
4. **TEXT**: Large, Bold, Sans-Serif. Pure White with a sharp Drop Shadow.
`;

const STYLE_DIRECTIONS = [
  { name: "Viral Pop", instruction: "Analyze the topic and pick the 2 most vibrant complementary colors. High saturation and gloss." },
  { name: "Cinematic Drama", instruction: "Dramatic studio lighting, deep shadows, and high-energy atmospheric effects." },
  { name: "Luxury Prestige", instruction: "Glossy, polished textures with reflective highlights and a clean, powerful composition." }
];

export const generateBeastThumbnails = async (
  contextPrompt: string,
  overlayText: string,
  emotion: string,
  aspectRatio: "16:9" | "3:4" | "4:3",
  selfieBase64?: string,
  designRefBase64?: string,
  advancedStyle?: string
): Promise<GeneratedResult[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found. Please select a key first.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const promises = STYLE_DIRECTIONS.map(async (style) => {
    const seed = Math.floor(Math.random() * 1000000);
    const parts: any[] = [];

    // Add Reference Images if they exist
    if (selfieBase64) {
      parts.push({
        inlineData: {
          data: selfieBase64.split(',')[1],
          mimeType: 'image/png',
        },
      });
    }
    if (designRefBase64) {
      parts.push({
        inlineData: {
          data: designRefBase64.split(',')[1],
          mimeType: 'image/png',
        },
      });
    }

    const layoutInstruction = aspectRatio === "3:4" 
      ? "LAYOUT: Vertical Portrait. Subject fills most of the frame. Text at top." 
      : `LAYOUT: Horizontal ${aspectRatio}. Subject on one side, Text on other. Large subject. Full Bleed.`;

    const userInstruction = `
    ${BASE_SYSTEM_PROMPT}

    TASK: Create a ${style.name} YouTube thumbnail.
    
    DETAILS:
    - **Topic**: "${contextPrompt}"
    - **Text Overlay**: "${overlayText}"
    - **Desired Emotion**: "${emotion}"
    - **Style Directive**: ${style.instruction}
    - **Aspect Ratio**: ${aspectRatio}
    ${advancedStyle ? `- **Custom Style Overrides**: "${advancedStyle}"` : ""}

    CONSTRAINTS:
    1. ${layoutInstruction}
    2. **IMAGE 1 (if provided)**: This is the SUBJECT FACE. Preserve the face and hair length exactly. Apply emotion: ${emotion}.
    3. **IMAGE 2 (if provided)**: This is the DESIGN REFERENCE. Use its composition, color balance, and lighting style as inspiration, but apply it to the Topic: "${contextPrompt}".
    4. **NO ABSTRACT SHAPES**: Use a realistic 3D set or environment.
    5. **NO OUTLINES**: Use lighting and blur for separation.
    6. **COLORS**: Glossy, bold, high-contrast, dual-tone.
    `;

    parts.push({ text: userInstruction });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts },
        config: {
          imageConfig: { aspectRatio, imageSize: "2K" },
          seed: seed, 
        },
      });

      if (response.candidates?.[0].content.parts) {
        const imagePart = response.candidates[0].content.parts.find(p => p.inlineData);
        if (imagePart) {
          return {
            url: `data:image/png;base64,${imagePart.inlineData.data}`,
            style: style.name
          };
        }
      }
      return null;
    } catch (e) {
      console.error(`Generation failed:`, e);
      return null;
    }
  });

  const results = await Promise.all(promises);
  const validResults = results.filter((r): r is GeneratedResult => r !== null);

  if (validResults.length === 0) throw new Error("Generation failed.");
  return validResults;
};
