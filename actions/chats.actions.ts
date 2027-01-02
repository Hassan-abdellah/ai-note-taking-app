"use server";

import { pinChat } from "@/db/queries";
import { revalidatePath } from "next/cache";

export const pinChatActions = async (chatId: string, is_pinned: boolean) => {
  try {
    const isUpdated = await pinChat(chatId, is_pinned);
    if (!isUpdated) return { error: "Chat Not Found" };
  } catch (error) {
    console.log("error", error);
    return { error: "Error Happened" };
  }

  revalidatePath("/", "layout");
  return { error: null };
};
