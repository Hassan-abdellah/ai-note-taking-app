import { asc, desc, eq } from "drizzle-orm";
import { db } from "./index";
import { chats, ChatType, messages } from "./schemas";
import { UIMessage } from "ai";

// load chats
export const listChats = async (): Promise<ChatType[]> => {
  return db.query.chats.findMany({ orderBy: desc(chats.createdAt) });
};

// load chat
export const loadChat = async (
  chatId: string,
): Promise<ChatType | undefined> => {
  return db.query.chats.findFirst({
    where: eq(chats.id, chatId),
  });
};

// create chat
export const createChat = async (id: string) => {
  await db.insert(chats).values({ id }).onConflictDoNothing();
};
// save title
export const saveChatTitle = async (chatId: string, title: string) => {
  const chatUpdated = await db
    .update(chats)
    .set({ title })
    .where(eq(chats.id, chatId))
    .returning({ id: chats.id });
  return chatUpdated.length > 0;
};
// save title
export const pinChat = async (chatId: string, isPinned: boolean) => {
  const chatUpdated = await db
    .update(chats)
    .set({ isPinned })
    .where(eq(chats.id, chatId))
    .returning({ id: chats.id });
  return chatUpdated.length > 0;
};
// delete chat
export const deleteChat = async (chatId: string) => {
  const chatDeleted = await db
    .delete(chats)
    .where(eq(chats.id, chatId))
    .returning({ id: chats.id });
  return chatDeleted.length > 0;
};

// save messages
export const saveMessage = async (chatId: string, message: UIMessage) => {
  await db
    .insert(messages)
    .values({
      chatId,
      parts: message.parts,
      role: message.role,
      id: message.id,
    })
    .onConflictDoNothing();
};

// load message

export const loadMessages = async (chatId: string): Promise<UIMessage[]> => {
  return db.query.messages.findMany({
    where: eq(messages.chatId, chatId),
    orderBy: asc(messages.createdAt),
  });
};
