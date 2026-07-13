import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Processes user commands using Gemini API, forcing a structured JSON output
 * @param {string} userText Message input from the user
 * @returns {Promise<Object>} JSON response matching { reply, mutation }
 */
export async function processUserCommand(userText) {
  if (!genAI) {
    // Robust mock fallback for preview/development when API key is missing
    return new Promise((resolve) => {
      setTimeout(() => {
        const text = userText.toLowerCase();
        let color = null;
        let reply = `I received: "${userText}". Configure VITE_GEMINI_API_KEY to test real-time AI controls.`;

        if (text.includes("premium") && (text.includes("roof") || text.includes("tile"))) {
          resolve({
            reply: "Upgraded the roof type to Premium Clay Tile. The bill of quantities and live cost estimation have been updated. / වහලයේ වර්ගය වාරික මැටි ටයිල් දක්වා වැඩි දියුණු කර ඇත.",
            mutation: { target: "roof", type: "premium" }
          });
          return;
        } else if (text.includes("standard") && (text.includes("roof") || text.includes("shingle"))) {
          resolve({
            reply: "Reverting the roof type to Standard Shingle. / වහලයේ වර්ගය සම්මත ෂින්ගල් වහලයක් දක්වා වෙනස් කරන ලදී.",
            mutation: { target: "roof", type: "standard" }
          });
          return;
        }

        if (text.includes("blue")) {
          color = "#1E3A8A";
          reply = "Sure! I have updated the wall color to Royal Blue. / මම බිත්ති වල පාට රාජකීය නිල් පැහැයට වෙනස් කළා.";
        } else if (text.includes("green")) {
          color = "#10B981";
          reply = "Wall color updated to Emerald Green successfully. / බිත්ති වල පාට එමරල්ඩ් කොළ පැහැයට වෙනස් කරන ලදී.";
        } else if (text.includes("red")) {
          color = "#EF4444";
          reply = "Setting the house wall color to Coral Red. / බිත්ති වල පාට කොරල් රතු පැහැයට වෙනස් කරන ලදී.";
        } else if (text.includes("grey") || text.includes("gray")) {
          color = "#cbd5e1";
          reply = "Walls have been set to slate grey. / බිත්ති ස්ලේට් අළු පැහැයට සකසා ඇත.";
        } else if (text.includes("yellow")) {
          color = "#F59E0B";
          reply = "Brightening the layout with warm yellow walls. / බිත්ති උණුසුම් කහ පැහැයට සකසන ලදී.";
        }


        resolve({
          reply,
          mutation: color ? { target: "wall", color } : null
        });
      }, 800);
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
      systemInstruction: `You are an AI Architect Assistant. Your job is to parse the user's request and return a single valid JSON object.
Do NOT include any markdown code blocks (like \`\`\`json) or extra text. Return ONLY the JSON object.
If the user wants to change the wall color, identify the color they want and format the JSON.
The JSON format MUST be exactly:
{
  "reply": "A friendly message in Sinhala/English describing what was done or answering the user's question",
  "mutation": {
    "target": "wall",
    "color": "#hexcode"
  }
}
If the user's message is not a color change request, set the mutation field to null.`,
    });

    const result = await model.generateContent(userText);
    const responseText = result.response.text();
    return JSON.parse(responseText.trim());
  } catch (error) {
    console.error("Error processing user command with Gemini API:", error);
    return {
      reply: `Error matching API connection: ${error.message}`,
      mutation: null
    };
  }
}

// Keep generateResponse for backward compatibility / fallback reference
export async function generateResponse(userMessage) {
  const result = await processUserCommand(userMessage);
  return result.reply;
}
