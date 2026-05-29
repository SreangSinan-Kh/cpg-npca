export async function handler(event, context) {
  // អនុញ្ញាតតែ Method POST ប៉ុណ្ណោះ
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const requestBody = JSON.parse(event.body);

    // ទាញយក API Key របស់ Gemini ពី Netlify Environment Variables
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return { 
        statusCode: 500, 
        body: JSON.stringify({ error: { message: "មិនទាន់មាន GEMINI_API_KEY នៅក្នុង Netlify ទេ" } }) 
      };
    }

    // កំណត់ Model និង URL របស់ Google Gemini API
    const model = "gemini-1.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    // រៀបចំទិន្នន័យ (Payload) ពីទម្រង់ចាស់ ទៅជាទម្រង់ដែល Google Gemini ត្រូវការ
    const geminiPayload = {
      systemInstruction: {
        parts: [{ text: requestBody.system || "" }]
      },
      contents: requestBody.messages.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      })),
      generationConfig: {
        maxOutputTokens: 2048, // អនុញ្ញាតឱ្យ Gemini សរសេរចម្លើយបានវែងជាងមុន
      }
    };

    // ហៅទៅកាន់ API របស់ Google
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(geminiPayload)
    });

    const data = await response.json();

    // ប្រសិនបើមាន Error ពីខាង Google API
    if (data.error) {
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: { message: data.error.message } })
      };
    }

    // ទាញយកអត្ថបទចម្លើយពី Gemini
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "មិនមានចម្លើយតបវិញទេ";

    // បំប្លែងទម្រង់ចម្លើយត្រឡប់ទៅវិញ ឱ្យដូចទម្រង់ Claude ដែល App.jsx កំពុងរង់ចាំទទួល
    const formattedResponse = {
      content: [
        { text: responseText }
      ]
    };

    return {
      statusCode: 200,
      body: JSON.stringify(formattedResponse)
    };

  } catch (error) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: { message: error.message } }) 
    };
  }
}