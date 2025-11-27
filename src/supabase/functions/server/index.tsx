import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-2b7f0fb3/health", (c) => {
  return c.json({ status: "ok" });
});

// Plant identification endpoint using OpenAI Vision API
app.post("/make-server-2b7f0fb3/identify-plant", async (c) => {
  try {
    const { imageBase64 } = await c.req.json();
    
    if (!imageBase64) {
      return c.json({ error: "Image is required" }, 400);
    }

    const openaiApiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiApiKey) {
      console.error("OpenAI API key is not configured");
      return c.json({ error: "OpenAI API key is not configured" }, 500);
    }

    // Call OpenAI Vision API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Analyse cette image et identifie la plante. Si tu es certain, donne une seule plante. Si tu as un doute, propose 2 à 4 options possibles.

Réponds UNIQUEMENT avec un objet JSON dans ce format exact, sans texte supplémentaire:
{
  "plants": [
    {
      "name": "nom commun de la plante en français",
      "scientificName": "nom scientifique latin",
      "wateringFrequencyDays": nombre entre 3 et 14,
      "description": "description courte de la plante en 1-2 phrases",
      "confidence": nombre entre 0 et 1
    }
  ]
}

Si ce n'est pas une plante ou si tu n'es pas sûr du tout, réponds avec un seul élément avec confidence < 0.5
Si tu es certain (confidence > 0.85), donne une seule option
Si tu as un doute (confidence entre 0.5 et 0.85), propose 2-4 options triées par probabilité décroissante`
              },
              {
                type: "image_url",
                image_url: {
                  url: imageBase64,
                },
              },
            ],
          },
        ],
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenAI API error: ${response.status} - ${errorText}`);
      return c.json({ error: `OpenAI API error: ${response.statusText}` }, response.status);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      console.error("No content in OpenAI response");
      return c.json({ error: "No response from OpenAI" }, 500);
    }

    // Parse the JSON response
    let plantData;
    try {
      plantData = JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse OpenAI response as JSON:", content);
      return c.json({ error: "Invalid response format from AI" }, 500);
    }

    return c.json(plantData);
  } catch (error) {
    console.error("Error identifying plant:", error);
    return c.json({ error: `Error identifying plant: ${error.message}` }, 500);
  }
});

Deno.serve(app.fetch);