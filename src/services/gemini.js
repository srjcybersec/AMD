const GEMINI_BASE_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

async function geminiRequest(parts) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY");
  }

  const response = await fetch(`${GEMINI_BASE_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini request failed: ${errorText}`);
  }

  const payload = await response.json();
  return (
    payload?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ??
    "No AI response available."
  );
}

export async function analyzeFoodImage(base64Image) {
  return geminiRequest([
    {
      text: "Identify this food and return JSON with fields: name, calories, protein, carbs, fats, confidence, notes.",
    },
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Image,
      },
    },
  ]);
}

export async function generateNudge(profile, meals) {
  return geminiRequest([
    {
      text: `You are a health coach. Profile: ${JSON.stringify(
        profile
      )}. Meals: ${JSON.stringify(meals)}. Provide one motivational nudge under 35 words.`,
    },
  ]);
}

export async function getMealSwap(meal) {
  return geminiRequest([
    {
      text: `Suggest 2 healthy alternatives for this meal with reason and macro impact: ${meal}`,
    },
  ]);
}

export async function getInsights(weeklyData) {
  return geminiRequest([
    {
      text: `Analyze this weekly nutrition/activity dataset and provide top 3 behavior insights and 2 actionable recommendations: ${JSON.stringify(
        weeklyData
      )}`,
    },
  ]);
}
