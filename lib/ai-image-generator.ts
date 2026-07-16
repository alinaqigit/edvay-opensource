export async function generateImageURL(prompt: string): Promise<string | null> {
  let apiKey = process.env.IDEOGRAM_API_KEY || "";
  if (apiKey) {
    apiKey = apiKey.replace(/^["']|["']$/g, "").trim();
  }

  if (!apiKey) {
    return null;
  }

  const response = await fetch("https://api.ideogram.ai/v1/ideogram-v4/generate", {
    method: "POST",
    headers: {
      "Api-Key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text_prompt: prompt,
      aspect_ratio: "4:3",
      quality: "TURBO",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ideogram API failed: ${response.status} - ${errorText}`);
  }

  const data = (await response.json()) as {
    data?: Array<{ url?: string }>;
  };

  const url = data.data?.[0]?.url;
  if (!url) {
    throw new Error("Ideogram returned no image URL.");
  }

  return url;
}
