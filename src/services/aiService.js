const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export async function sendAIMessage(model, message) {
  if (!API_BASE_URL) {
    throw new Error("AI backend is not configured yet.");
  }

  if (!message || !message.trim()) {
    throw new Error("Please enter a message.");
  }

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      message: message.trim()
    })
  });

  if (!response.ok) {
    throw new Error("AI service request failed.");
  }

  return await response.json();
}
