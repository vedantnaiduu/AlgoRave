import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { corsHeaders } from "../_shared/cors.ts";
import { STRUDEL_SYSTEM_PROMPT } from "../_shared/prompts.ts";

interface GenerateRequest {
  prompt: string;
  challenge_id?: string;
  constraints?: {
    max_instruments?: number;
    required_tags?: string[];
    bpm_range?: [number, number];
  };
}

interface GenerateResponse {
  title: string;
  bpm: number;
  tags: string[];
  code: string;
  instruments: string[];
}

// Fallback safe beat pattern
const SAFE_BEAT: GenerateResponse = {
  title: "Minimal Beat",
  bpm: 120,
  tags: ["minimal", "techno"],
  code: `setcpm(30)

// kick pattern
$: s("bd").gain(1)

// hi-hats
$: s("hh*4").gain(0.6)

// snare on 2 and 4
$: s("~ sd ~ sd").gain(0.8)`,
  instruments: ["bd", "sd", "hh"],
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt, constraints }: GenerateRequest = await req.json();

    if (!prompt || prompt.trim().length < 3) {
      return new Response(
        JSON.stringify({ error: "Prompt is required (min 3 characters)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get API key from environment
    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    let result: GenerateResponse;

    if (anthropicKey) {
      result = await generateWithClaude(prompt, constraints, anthropicKey);
    } else if (openaiKey) {
      result = await generateWithOpenAI(prompt, constraints, openaiKey);
    } else {
      // Demo mode - return safe beat with modified title
      console.log("No API keys found, using demo mode");
      result = {
        ...SAFE_BEAT,
        title: `Vibe: ${prompt.slice(0, 30)}`,
        tags: extractTags(prompt),
      };
    }

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Generation error:", error);
    
    // Return safe beat on error
    return new Response(
      JSON.stringify(SAFE_BEAT),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

async function generateWithClaude(
  prompt: string,
  constraints: GenerateRequest["constraints"],
  apiKey: string
): Promise<GenerateResponse> {
  let userPrompt = `Create a Strudel pattern for this vibe: "${prompt}"`;
  
  if (constraints) {
    if (constraints.max_instruments) {
      userPrompt += `\nUse maximum ${constraints.max_instruments} instruments.`;
    }
    if (constraints.bpm_range) {
      userPrompt += `\nBPM should be between ${constraints.bpm_range[0]} and ${constraints.bpm_range[1]}.`;
    }
    if (constraints.required_tags?.length) {
      userPrompt += `\nMust include these vibes: ${constraints.required_tags.join(", ")}.`;
    }
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: STRUDEL_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.content[0]?.text || "";
  
  return parseGenerationResponse(content);
}

async function generateWithOpenAI(
  prompt: string,
  constraints: GenerateRequest["constraints"],
  apiKey: string
): Promise<GenerateResponse> {
  let userPrompt = `Create a Strudel pattern for this vibe: "${prompt}"`;
  
  if (constraints) {
    if (constraints.max_instruments) {
      userPrompt += `\nUse maximum ${constraints.max_instruments} instruments.`;
    }
    if (constraints.bpm_range) {
      userPrompt += `\nBPM should be between ${constraints.bpm_range[0]} and ${constraints.bpm_range[1]}.`;
    }
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: STRUDEL_SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || "";
  
  return parseGenerationResponse(content);
}

function parseGenerationResponse(content: string): GenerateResponse {
  try {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        title: parsed.title || "Untitled",
        bpm: parsed.bpm || 120,
        tags: Array.isArray(parsed.tags) ? parsed.tags : [],
        code: parsed.code || SAFE_BEAT.code,
        instruments: Array.isArray(parsed.instruments) ? parsed.instruments : [],
      };
    }
  } catch (e) {
    console.error("Failed to parse response:", e);
  }
  
  return SAFE_BEAT;
}

function extractTags(prompt: string): string[] {
  const keywords = ["techno", "house", "ambient", "acid", "dark", "chill", "hard", "minimal", "deep", "progressive"];
  const found = keywords.filter(kw => prompt.toLowerCase().includes(kw));
  return found.length > 0 ? found : ["electronic"];
}

