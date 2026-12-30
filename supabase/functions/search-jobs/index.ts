
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const send = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  try {
    const body = await req.json();

    const action = body.action || "search";
    const apiKey = Deno.env.get("JSEARCH_API_KEY");

    if (!apiKey) {
      return send({ error: "JSearch API key is missing." }, 500);
    }

    const params = new URLSearchParams();
    let endpoint: string;

    if (action === "search") {
      const query = body.query;

      if (
        typeof query !== "string" ||
        query.trim().length < 2
      ) {
        return send({
          error: "Please enter a valid job search query.",
        }, 400);
      }

      endpoint = "search-v2";
      params.set("query", query.trim());
      params.set("num_pages", "1");
      params.set("country", "in");

    } else if (action === "details") {
      const jobId = body.job_id;

      if (typeof jobId !== "string" || !jobId.trim()) {
        return send({ error: "Job ID is required." }, 400);
      }

      endpoint = "job-details";
      params.set("job_id", jobId.trim());
    } else {
      return send({ error: "Invalid action." }, 400);
    }

    const response = await fetch(
      `https://jsearch.p.rapidapi.com/${endpoint}?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("JSearch API error:", result);

      return send({
        error: result?.message || "JSearch API request failed.",
        upstreamStatus: response.status,
      }, 502);
    }

    return send(result);

  } catch (error) {
    console.error("Edge Function error:", error);

    return send({
      error: error instanceof Error
        ? error.message
        : "Internal server error.",
    }, 500);
  }
});
