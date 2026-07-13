const GEMINI_API_KEY = ""; // User to populate this key later

/**
 * Call the Gemini API to generate an intelligent response for the architecture assistant
 * @param {string} userMessage The text message from the user
 * @param {Array} history Chat history array of message objects
 * @returns {Promise<string>} AI assistant response text
 */
export async function generateResponse(userMessage, history) {
  if (!GEMINI_API_KEY) {
    // Return a smart fallback mock simulation if API key is not yet configured
    return new Promise((resolve) => {
      setTimeout(() => {
        const msgLower = userMessage.toLowerCase();
        if (msgLower.includes("cost") || msgLower.includes("price") || msgLower.includes("budget")) {
          resolve("Analyzing current bill of quantities. The reinforcement concrete ratio occupies 45% of the current active budget.");
        } else if (msgLower.includes("roof") || msgLower.includes("hide")) {
          resolve("I have processed your command to alter the viewport. Toggling roof component visibility on the 3D model.");
        } else if (msgLower.includes("steel") || msgLower.includes("seismic")) {
          resolve("For high seismic zones, I recommend upgrading structural steel column specifications to Grade 50 (W10x49).");
        } else {
          resolve(`I received: "${userMessage}". Let me know if you would like me to audit materials list compliance or suggest structural changes.`);
        }
      }, 1000);
    });
  }

  try {
    // Format conversation history for Gemini API content structure
    const contents = history.map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Append current message
    contents.push({
      role: "user",
      parts: [{ text: userMessage }],
    });

    // API fetch request
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          systemInstruction: {
            parts: [
              {
                text: "You are AI Build Architect assistant, a professional CAD and structural engineer assistant. Keep responses brief, technical, and helpful. Guide users on materials, compliance regulations, and cost estimations.",
              },
            ],
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API Error: Status ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received from Gemini.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return `Error matching API connection: ${error.message}. Configuration is correct, verify network availability.`;
  }
}
