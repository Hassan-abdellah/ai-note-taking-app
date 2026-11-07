import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export const POST = async (req: Request) => {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const results = streamText({
    model: groq("openai/gpt-oss-120b"),
    system: "Your a learning assistant",
    messages: await convertToModelMessages(messages),
  });

  return results.toUIMessageStreamResponse();
};
