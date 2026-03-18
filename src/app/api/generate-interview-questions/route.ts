import { logger } from "@/lib/logger";
import { getOpenRouterClient, getOpenRouterModel } from "@/lib/openrouter";
import { SYSTEM_PROMPT, generateQuestionsPrompt } from "@/lib/prompts/generate-questions";
import { NextResponse } from "next/server";

export const maxDuration = 60;

const stripHtml = (html: string) => {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const fetchJdText = async (jdUrl: string) => {
  try {
    const response = await fetch(jdUrl, { cache: "no-store" });
    if (!response.ok) return "";
    const html = await response.text();
    const text = stripHtml(html);
    return text.slice(0, 6000);
  } catch (error) {
    return "";
  }
};

export async function POST(req: Request) {
  logger.info("generate-interview-questions request received");
  const body = await req.json();

  const openai = getOpenRouterClient();
  const model = getOpenRouterModel();

  try {
    const jdText = body.jdUrl ? await fetchJdText(body.jdUrl) : "";
    const mergedContext = [
      body.context ? `Company focus points: ${body.context}` : "",
      jdText ? `Job Description (from link): ${jdText}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const promptBody = {
      ...body,
      context: mergedContext,
    };

    const baseCompletion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: generateQuestionsPrompt(promptBody),
        },
      ],
      response_format: { type: "json_object" },
    });

    const basePromptOutput = baseCompletion.choices[0] || {};
    const content = basePromptOutput.message?.content;

    logger.info("Interview questions generated successfully");

    return NextResponse.json(
      {
        response: content,
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error generating interview questions");

    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}
