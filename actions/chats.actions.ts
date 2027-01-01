"use server";

import { pinChat } from "@/db/queries";
import { revalidatePath } from "next/cache";

export const pinChatActions = async (chatId: string, is_pinned: boolean) => {
  await pinChat(chatId, is_pinned);
  revalidatePath("/", "layout");
};
