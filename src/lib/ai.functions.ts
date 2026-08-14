import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

const RunAiSchema = z.object({
  system: z.string().min(1),
  messages: z.array(MessageSchema).min(1),
});

export const runAi = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => RunAiSchema.parse(input))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("AI is not configured yet.");

    const { streamText } = await import("ai");
    const { createOpenAICompatible } = await import("@ai-sdk/openai-compatible");

    const gateway = createOpenAICompatible({
      name: "lovable",
      baseURL: "https://ai.gateway.lovable.dev/v1",
      headers: { "Lovable-API-Key": key },
    });

    try {
      const result = streamText({
        model: gateway("google/gemini-3.6-flash"),
        system: data.system,
        messages: data.messages,
      });
      return { text: await result.text };
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message.includes("429")) {
        throw new Error("Rate limit reached — please try again in a moment.");
      }
      if (message.includes("402")) {
        throw new Error("AI credits exhausted. Add credits in your workspace to continue.");
      }
      throw new Error("The AI request failed. Please try again.");
    }
  });
