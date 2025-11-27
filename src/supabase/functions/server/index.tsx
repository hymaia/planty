import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.39.3";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable CORS for all routes and methods (must be first)
app.use(
  "*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// Enable logger
app.use('*', logger(console.log));

// Global error handler
app.onError((err, c) => {
  console.error('Global error handler:', err);
  return c.json({ 
    error: `Server error: ${err.message}`,
    timestamp: new Date().toISOString()
  }, 500);
});

// Health check endpoint
app.get("/make-server-2b7f0fb3/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint
app.post("/make-server-2b7f0fb3/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    if (password.length < 6) {
      return c.json({ error: "Password must be at least 6 characters" }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    const { data, error } = await supabase.auth.admin.createUser({
      email: email,
      password: password,
      user_metadata: { name: name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error("Error creating user:", error);
      
      // Handle specific error cases
      if (error.message.includes("already been registered") || error.code === "email_exists") {
        return c.json({ 
          error: "Un compte existe déjà avec cet email. Essayez de vous connecter.",
          code: "email_exists"
        }, 409);
      }
      
      return c.json({ error: error.message }, 400);
    }

    if (!data.user) {
      return c.json({ error: "Failed to create user" }, 500);
    }

    // Initialize user data in KV store
    await kv.set(`user:${data.user.id}:stats`, JSON.stringify({
      totalPoints: 0,
      currentLevel: 1,
      plantsOwned: 0,
      perfectWaterings: 0
    }));

    await kv.set(`user:${data.user.id}:plants`, JSON.stringify([]));

    return c.json({ 
      success: true,
      userId: data.user.id,
      email: data.user.email
    });
  } catch (error) {
    console.error("Error in signup endpoint:", error);
    return c.json({ error: `Signup error: ${error.message}` }, 500);
  }
});

// Save user plants endpoint (protected)
app.post("/make-server-2b7f0fb3/save-plants", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    let user;
    try {
      const { data, error } = await supabase.auth.getUser(accessToken);
      if (error) throw error;
      user = data.user;
    } catch (authError) {
      console.error("Authorization error while saving plants:", authError);
      return c.json({ error: "Invalid or expired token" }, 401);
    }
    
    if (!user?.id) {
      return c.json({ error: "User not found" }, 401);
    }

    const { plants } = await c.req.json();
    
    if (!plants) {
      return c.json({ error: "Plants data is required" }, 400);
    }

    try {
      await kv.set(`user:${user.id}:plants`, JSON.stringify(plants));
    } catch (kvError) {
      console.error("KV store error while saving plants:", kvError);
      return c.json({ error: "Database temporarily unavailable" }, 503);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error saving plants:", error);
    return c.json({ error: `Error saving plants: ${error.message}` }, 500);
  }
});

// Load user plants endpoint (protected)
app.get("/make-server-2b7f0fb3/load-plants", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user?.id) {
      console.error("Authorization error while loading plants:", error);
      return c.json({ error: "Unauthorized" }, 401);
    }

    const plantsData = await kv.get(`user:${user.id}:plants`);
    const plants = plantsData ? JSON.parse(plantsData) : [];

    return c.json({ plants });
  } catch (error) {
    console.error("Error loading plants:", error);
    return c.json({ error: `Error loading plants: ${error.message}` }, 500);
  }
});

// Save user stats endpoint (protected)
app.post("/make-server-2b7f0fb3/save-stats", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    let user;
    try {
      const { data, error } = await supabase.auth.getUser(accessToken);
      if (error) throw error;
      user = data.user;
    } catch (authError) {
      console.error("Authorization error while saving stats:", authError);
      return c.json({ error: "Invalid or expired token" }, 401);
    }
    
    if (!user?.id) {
      return c.json({ error: "User not found" }, 401);
    }

    const { stats } = await c.req.json();
    
    if (!stats) {
      return c.json({ error: "Stats data is required" }, 400);
    }

    try {
      await kv.set(`user:${user.id}:stats`, JSON.stringify(stats));
    } catch (kvError) {
      console.error("KV store error while saving stats:", kvError);
      return c.json({ error: "Database temporarily unavailable" }, 503);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error saving stats:", error);
    return c.json({ error: `Error saving stats: ${error.message}` }, 500);
  }
});

// Load user stats endpoint (protected)
app.get("/make-server-2b7f0fb3/load-stats", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user?.id) {
      console.error("Authorization error while loading stats:", error);
      return c.json({ error: "Unauthorized" }, 401);
    }

    const statsData = await kv.get(`user:${user.id}:stats`);
    const stats = statsData ? JSON.parse(statsData) : {
      totalPoints: 0,
      currentLevel: 1,
      plantsOwned: 0,
      perfectWaterings: 0
    };

    return c.json({ stats });
  } catch (error) {
    console.error("Error loading stats:", error);
    return c.json({ error: `Error loading stats: ${error.message}` }, 500);
  }
});

// Save user achievements endpoint (protected)
app.post("/make-server-2b7f0fb3/save-achievements", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    let user;
    try {
      const { data, error } = await supabase.auth.getUser(accessToken);
      if (error) throw error;
      user = data.user;
    } catch (authError) {
      console.error("Authorization error while saving achievements:", authError);
      return c.json({ error: "Invalid or expired token" }, 401);
    }
    
    if (!user?.id) {
      return c.json({ error: "User not found" }, 401);
    }

    const { achievements } = await c.req.json();
    
    if (!achievements) {
      return c.json({ error: "Achievements data is required" }, 400);
    }

    try {
      await kv.set(`user:${user.id}:achievements`, JSON.stringify(achievements));
    } catch (kvError) {
      console.error("KV store error while saving achievements:", kvError);
      return c.json({ error: "Database temporarily unavailable" }, 503);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error saving achievements:", error);
    return c.json({ error: `Error saving achievements: ${error.message}` }, 500);
  }
});

// Load user achievements endpoint (protected)
app.get("/make-server-2b7f0fb3/load-achievements", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user?.id) {
      console.error("Authorization error while loading achievements:", error);
      return c.json({ error: "Unauthorized" }, 401);
    }

    const achievementsData = await kv.get(`user:${user.id}:achievements`);
    const achievements = achievementsData ? JSON.parse(achievementsData) : [];

    return c.json({ achievements });
  } catch (error) {
    console.error("Error loading achievements:", error);
    return c.json({ error: `Error loading achievements: ${error.message}` }, 500);
  }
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

    // Call OpenAI Vision API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openaiApiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Analyse cette image et identifie la plante. Si tu es certain, donne une seule plante. Si tu as un doute, propose 2 à 4 options possibles.

Pour chaque plante identifiée, fournis des informations COMPLÈTES et PRÉCISES. Si tu ne connais pas une information avec certitude, mets "Non disponible" pour ce champ. Ne jamais inventer ou deviner.

Réponds UNIQUEMENT avec un objet JSON dans ce format exact, sans texte supplémentaire:
{
  "plants": [
    {
      "name": "nom commun de la plante en français",
      "scientificName": "nom scientifique latin",
      "wateringFrequencyDays": nombre entre 3 et 30 (entier),
      "description": "description courte de la plante en 2-3 phrases",
      "confidence": nombre entre 0 et 1,
      "lightRequirements": "Besoins en lumière précis (ex: Lumière indirecte vive, Mi-ombre, Plein soleil)",
      "humidityLevel": "Niveau d'humidité requis (ex: Humidité élevée 60-80%, Humidité modérée 40-60%)",
      "temperatureRange": "Plage de température idéale (ex: 18-24°C)",
      "soilType": "Type de terreau recommandé",
      "careTips": ["Conseil pratique 1", "Conseil pratique 2", "Conseil pratique 3"],
      "commonProblems": ["Problème 1: Solution claire", "Problème 2: Solution claire"],
      "toxicity": "Information sur la toxicité (ex: Toxique pour les chats et chiens, Non toxique) ou Non disponible",
      "fertilizing": "Fréquence et type de fertilisation" ou "Non disponible",
      "pruning": "Conseils de taille" ou "Non disponible",
      "propagation": "Méthode de propagation (ex: Bouturage dans l'eau)" ou "Non disponible"
    }
  ]
}

Important:
- Si ce n'est pas une plante ou si tu n'es pas sûr du tout, réponds avec confidence < 0.5
- Si tu es certain (confidence > 0.85), donne une seule option avec toutes les informations
- Si tu as un doute (confidence entre 0.5 et 0.85), propose 2-4 options triées par probabilité
- Sois précis et actionnable dans tes conseils
- wateringFrequencyDays doit être réaliste (3-30 jours)
- Pour chaque champ que tu ne connais pas avec certitude, mets "Non disponible"`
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
        max_tokens: 2000,
      }),
    });

    clearTimeout(timeoutId); // Clear timeout after fetch completes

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
      // Clean the content - remove markdown code blocks if present
      let cleanContent = content.trim();
      
      // Remove markdown JSON code blocks (```json ... ``` or ``` ... ```)
      if (cleanContent.startsWith('```')) {
        // Remove opening ```json or ```
        cleanContent = cleanContent.replace(/^```(?:json)?\s*\n?/, '');
        // Remove closing ```
        cleanContent = cleanContent.replace(/\n?```\s*$/, '');
        cleanContent = cleanContent.trim();
      }
      
      plantData = JSON.parse(cleanContent);
    } catch (e) {
      console.error("Failed to parse OpenAI response as JSON:", content);
      console.error("Parse error:", e.message);
      return c.json({ error: "Invalid response format from AI" }, 500);
    }

    return c.json(plantData);
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError.name === 'AbortError') {
        console.error("OpenAI request timeout");
        return c.json({ error: "Request timeout - Please try again" }, 504);
      }
      throw fetchError;
    }
  } catch (error) {
    console.error("Error identifying plant:", error);
    return c.json({ error: `Error identifying plant: ${error.message}` }, 500);
  }
});

// Get detailed plant information endpoint
app.post("/make-server-2b7f0fb3/get-plant-info", async (c) => {
  try {
    const { plantName } = await c.req.json();
    
    if (!plantName) {
      return c.json({ error: "Plant name is required" }, 400);
    }

    const openaiApiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiApiKey) {
      console.error("OpenAI API key is not configured");
      return c.json({ error: "OpenAI API key is not configured" }, 500);
    }

    // Call OpenAI API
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
            role: "system",
            content: `Tu es un expert en botanique et en entretien des plantes d'intérieur. 
            Tu dois fournir des informations précises, claires et actionnables sur les plantes.
            Si tu ne connais pas une information avec certitude, réponds "Non disponible" pour ce champ.
            Ne jamais inventer ou deviner des informations.
            Réponds toujours en français.
            Format de réponse: JSON uniquement.`
          },
          {
            role: "user",
            content: `Donne-moi des informations détaillées sur la plante "${plantName}".

Format JSON strict:
{
  "name": "Nom commun de la plante",
  "scientificName": "Nom scientifique latin",
  "wateringFrequencyDays": nombre de jours entre arrosages (entier),
  "description": "Description courte de la plante (2-3 phrases)",
  "lightRequirements": "Besoins en lumière précis (ex: Lumière indirecte vive, Mi-ombre, etc.)",
  "humidityLevel": "Niveau d'humidité requis (ex: Humidité élevée 60-80%, Humidité modérée 40-60%)",
  "temperatureRange": "Plage de température idéale (ex: 18-24°C)",
  "soilType": "Type de terreau recommandé",
  "careTips": ["Conseil 1", "Conseil 2", "Conseil 3"] (3-5 conseils pratiques),
  "commonProblems": ["Problème 1: Solution", "Problème 2: Solution"] (2-4 problèmes courants avec solutions),
  "toxicity": "Information sur la toxicité (ex: Toxique pour les chats et chiens, Non toxique, etc.) ou 'Non disponible'",
  "fertilizing": "Fréquence et type de fertilisation" ou "Non disponible",
  "pruning": "Conseils de taille" ou "Non disponible",
  "propagation": "Méthode de propagation" ou "Non disponible"
}

Important:
- wateringFrequencyDays doit être un nombre entier raisonnable (3-30 jours typiquement)
- Si tu ne connais pas une information, mets "Non disponible"
- Sois précis et pratique dans tes conseils`
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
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
    let plantInfo;
    try {
      plantInfo = JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse OpenAI response as JSON:", content);
      console.error("Parse error:", e.message);
      return c.json({ error: "Invalid response format from AI" }, 500);
    }

    // Validation: ensure wateringFrequencyDays is reasonable
    if (!plantInfo.wateringFrequencyDays || plantInfo.wateringFrequencyDays < 1) {
      plantInfo.wateringFrequencyDays = 7; // Default to weekly
    }
    if (plantInfo.wateringFrequencyDays > 30) {
      plantInfo.wateringFrequencyDays = 30; // Cap at monthly
    }

    // Filter out "Non disponible" values
    Object.keys(plantInfo).forEach(key => {
      const value = plantInfo[key];
      if (value === "Non disponible" || value === "Non disponible.") {
        plantInfo[key] = undefined;
      }
    });

    // Filter arrays to remove "Non disponible" items
    if (plantInfo.careTips) {
      plantInfo.careTips = plantInfo.careTips.filter(
        (tip: string) => tip !== "Non disponible" && tip !== "Non disponible."
      );
      if (plantInfo.careTips.length === 0) {
        plantInfo.careTips = undefined;
      }
    }

    if (plantInfo.commonProblems) {
      plantInfo.commonProblems = plantInfo.commonProblems.filter(
        (problem: string) => problem !== "Non disponible" && problem !== "Non disponible."
      );
      if (plantInfo.commonProblems.length === 0) {
        plantInfo.commonProblems = undefined;
      }
    }

    return c.json(plantInfo);
  } catch (error) {
    console.error("Error getting plant info:", error);
    return c.json({ error: `Error getting plant info: ${error.message}` }, 500);
  }
});

// Save chat feedback endpoint (protected)
app.post("/make-server-2b7f0fb3/save-feedback", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
    );

    let user;
    try {
      const { data, error } = await supabase.auth.getUser(accessToken);
      if (error) throw error;
      user = data.user;
    } catch (authError) {
      console.error("Authorization error while saving feedback:", authError);
      return c.json({ error: "Invalid or expired token" }, 401);
    }
    
    if (!user?.id) {
      return c.json({ error: "User not found" }, 401);
    }

    const { feedbackId, plantId, plantName, message, feedback, timestamp } = await c.req.json();
    
    if (!feedbackId || !feedback) {
      return c.json({ error: "Feedback ID and feedback value are required" }, 400);
    }

    const feedbackData = {
      feedbackId,
      userId: user.id,
      plantId,
      plantName,
      message,
      feedback, // "helpful" or "not_helpful"
      timestamp
    };

    try {
      // Save feedback with unique key
      await kv.set(`feedback:${feedbackId}`, JSON.stringify(feedbackData));
      
      // Also add to user's feedback list for easy retrieval
      const userFeedbackKey = `user:${user.id}:feedbacks`;
      const existingFeedbacks = await kv.get(userFeedbackKey);
      const feedbackList = existingFeedbacks ? JSON.parse(existingFeedbacks) : [];
      feedbackList.push(feedbackId);
      await kv.set(userFeedbackKey, JSON.stringify(feedbackList));
      
      console.log(`✅ Feedback saved: ${feedbackId} - ${feedback}`);
    } catch (kvError) {
      console.error("KV store error while saving feedback:", kvError);
      return c.json({ error: "Database temporarily unavailable" }, 503);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error saving feedback:", error);
    return c.json({ error: `Error saving feedback: ${error.message}` }, 500);
  }
});

// Plant chat assistant endpoint
app.post("/make-server-2b7f0fb3/chat-plant", async (c) => {
  try {
    const { plantName, scientificName, userMessage, conversationHistory } = await c.req.json();
    
    if (!userMessage) {
      return c.json({ error: "User message is required" }, 400);
    }

    const openaiApiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiApiKey) {
      console.error("OpenAI API key is not configured");
      return c.json({ error: "OpenAI API key is not configured" }, 500);
    }

    // Build conversation messages with context
    const systemPrompt = `Tu es un assistant expert en botanique et en entretien des plantes d'intérieur. 
Tu aides l'utilisateur avec sa plante : ${plantName}${scientificName ? ` (${scientificName})` : ''}.

Tu dois :
- Répondre en français de manière amicale et encourageante
- Donner des conseils précis et actionnables
- Être concis (2-4 phrases maximum par réponse)
- Utiliser des émojis pour rendre la conversation agréable
- Si l'utilisateur pose une question hors sujet (pas liée aux plantes), rappelle gentiment que tu es spécialisé dans les plantes

Ton ton : amical, expert mais accessible, encourageant.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...(conversationHistory || []),
      { role: "user", content: userMessage }
    ];

    // Call OpenAI API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: messages,
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenAI API error: ${response.status} - ${errorText}`);
      return c.json({ error: `OpenAI API error: ${response.statusText}` }, response.status);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content;

    if (!assistantMessage) {
      console.error("No content in OpenAI response");
      return c.json({ error: "No response from OpenAI" }, 500);
    }

    return c.json({ 
      message: assistantMessage,
      role: "assistant"
    });
  } catch (error) {
    console.error("Error in plant chat:", error);
    return c.json({ error: `Error in plant chat: ${error.message}` }, 500);
  }
});

// 404 handler - must be last
app.notFound((c) => {
  console.log(`404 Not Found: ${c.req.method} ${c.req.url}`);
  return c.json({ 
    error: "Not Found",
    path: c.req.url,
    method: c.req.method
  }, 404);
});

// Start the server
Deno.serve({
  port: 8000,
  onListen: ({ port, hostname }) => {
    console.log(`Server started on http://${hostname}:${port}`);
  },
}, app.fetch);