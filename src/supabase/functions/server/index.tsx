import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { readPromptFile } from "./readPrompt.ts";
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

    // Read prompt text from prompt.txt
    const promptText = await readPromptFile("./prompt.txt");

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
                text: promptText,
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