import { createChat, listChats, loadMessages, saveMessage } from "@/db/queries";
import { chatRequestSchema } from "@/schemas/model.schema";
import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, generateId, streamText } from "ai";
import { NextRequest, NextResponse } from "next/server";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;
// model
const model = groq("openai/gpt-oss-120b");

export const POST = async (req: NextRequest) => {
  // parse the request body
  const body = chatRequestSchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return new Response("Invalid request", { status: 400 });

  const { id: chatId, messages: userMessage } = body.data;

  // create chat
  await createChat(chatId);
  // save message
  await saveMessage(chatId, userMessage);

  // load the history of the messages on this chat
  const history = await loadMessages(chatId); // including the new message just created
  const results = streamText({
    model,
    system: "Your a learning assistant",
    messages: await convertToModelMessages(history),
  });

  results.consumeStream(); // finish even if the user closes the tab

  return results.toUIMessageStreamResponse({
    originalMessages: history,
    generateMessageId: generateId,
    onFinish: async ({ responseMessage }) => {
      if (responseMessage.parts.length > 0) {
        await saveMessage(chatId, responseMessage);
      }
    },
  });
};

// list all the chats
export const GET = async () => {
  const chats = await listChats();
  return NextResponse.json({ chats }, { status: 200 });
};
