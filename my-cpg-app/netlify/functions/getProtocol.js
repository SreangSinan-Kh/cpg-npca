export async function handler(event, context) {
  // អនុញ្ញាតតែ Method POST ប៉ុណ្ណោះ
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const requestBody = JSON.parse(event.body);

    // ហៅទៅកាន់ API របស់ Anthropic (Claude)
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY, // ទាញយក API Key ពី Netlify Environment Variables
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: requestBody.model || "claude-3-sonnet-20240229", // ប្រើ Model ដែលបោះពី Frontend ឬ Default
        max_tokens: 1000,
        system: requestBody.system,
        messages: requestBody.messages
      })
    });

    const data = await response.json();

    // បោះទិន្នន័យត្រឡប់ទៅឱ្យ Frontend (App.jsx) វិញ
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: error.message }) 
    };
  }
}