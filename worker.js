
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "POST, OPTIONS"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method === "GET") {
      return Response.json({
        status: "Quranul Qareem AI is running",
        model: "Gemma 4"
      });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: cors }
      );
    }

    try {
      const { question } = await request.json();

      if (typeof question !== "string" || !question.trim()) {
        return Response.json(
          { error: "Please enter a question" },
          { status: 400, headers: cors }
        );
      }

      const result = await env.AI.run(
        "@cf/google/gemma-4-26b-a4b-it",
        {
          messages: [
            {
              role: "system",
              content: "You are Quranul Qareem AI Assistant. Answer in the user's language. Be respectful and helpful about Islam. Never invent Quran verses, Hadith or references. If unsure, say so."
            },
            {
              role: "user",
              content: question.trim()
            }
          ]
        }
      );

      return Response.json(result, { headers: cors });

    } catch (error) {
      return Response.json(
        { error: String(error) },
        { status: 500, headers: cors }
      );
    }
  }
};
