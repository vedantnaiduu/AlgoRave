import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { corsHeaders } from "../_shared/cors.ts";
import { getMutationPrompt } from "../_shared/prompts.ts";

interface MutateRequest {
  code: string;
  mutation: string;
}

interface MutateResponse {
  code: string;
  changes: string[];
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { code, mutation }: MutateRequest = await req.json();

    if (!code || !mutation) {
      return new Response(
        JSON.stringify({ error: "Code and mutation type are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get API key from environment
    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    let result: MutateResponse;

    if (anthropicKey) {
      result = await mutateWithClaude(code, mutation, anthropicKey);
    } else if (openaiKey) {
      result = await mutateWithOpenAI(code, mutation, openaiKey);
    } else {
      // Demo mode - apply simple transformations
      result = applyDemoMutation(code, mutation);
    }

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Mutation error:", error);
    
    return new Response(
      JSON.stringify({ error: "Failed to apply mutation" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

async function mutateWithClaude(
  code: string,
  mutation: string,
  apiKey: string
): Promise<MutateResponse> {
  const prompt = getMutationPrompt(mutation, code);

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
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.content[0]?.text || "";
  
  // Extract code from response
  const codeMatch = content.match(/```(?:javascript)?\n?([\s\S]*?)```/) || 
                    [null, content.trim()];
  
  return {
    code: codeMatch[1]?.trim() || code,
    changes: [`Applied ${mutation} mutation`],
  };
}

async function mutateWithOpenAI(
  code: string,
  mutation: string,
  apiKey: string
): Promise<MutateResponse> {
  const prompt = getMutationPrompt(mutation, code);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || "";
  
  // Extract code from response
  const codeMatch = content.match(/```(?:javascript)?\n?([\s\S]*?)```/) || 
                    [null, content.trim()];
  
  return {
    code: codeMatch[1]?.trim() || code,
    changes: [`Applied ${mutation} mutation`],
  };
}

// Demo mutations when no API key is available
function applyDemoMutation(code: string, mutation: string): MutateResponse {
  let modifiedCode = code;
  const changes: string[] = [];

  switch (mutation) {
    case "harder_kick":
      modifiedCode = code.replace(/\.gain\(([0-9.]+)\)/g, (match, gain) => {
        const newGain = Math.min(parseFloat(gain) * 1.3, 1.5);
        return `.gain(${newGain.toFixed(1)})`;
      });
      if (code.includes('s("bd")') && !code.includes('.dist')) {
        modifiedCode = modifiedCode.replace(/s\("bd"\)/, 's("bd").dist(0.1)');
      }
      changes.push("Increased gains", "Added distortion to kick");
      break;

    case "add_swing":
      if (!code.includes('.swing')) {
        modifiedCode = code.replace(/s\("hh[^"]*"\)/g, (match) => `${match}.swing(0.15)`);
        changes.push("Added swing to hi-hats");
      }
      break;

    case "busier_hats":
      modifiedCode = code.replace(/s\("hh"\)/g, 's("hh*2")');
      modifiedCode = modifiedCode.replace(/s\("hh\*2"\)/g, 's("hh*4")');
      changes.push("Doubled hi-hat rate");
      break;

    case "more_reverb":
      if (!code.includes('.room')) {
        modifiedCode = code.replace(/\$:/g, (match, offset) => {
          if (offset > code.indexOf('$:')) {
            return '$:';
          }
          return match;
        });
        // Add room to melodic lines
        modifiedCode = modifiedCode.replace(/s\("(sawtooth|triangle|sine|square)"\)/g, 
          (match) => `${match}.room(0.6)`);
        changes.push("Added reverb to synths");
      }
      break;

    case "halftime":
      modifiedCode = code.replace(/setcpm\((\d+)\)/g, (match, bpm) => {
        const newBpm = Math.round(parseInt(bpm) / 2);
        return `setcpm(${newBpm})`;
      });
      changes.push("Halved tempo");
      break;

    default:
      changes.push(`Demo mode: ${mutation} would be applied with LLM`);
  }

  return { code: modifiedCode, changes };
}

