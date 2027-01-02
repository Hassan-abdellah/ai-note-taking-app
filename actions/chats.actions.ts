"use server";

import { deleteChat, pinChat, saveChatTitle } from "@/db/queries";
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

export const renameChatAction = async (chatId: string, chatTile: string) => {
  try {
    const isUpdated = await saveChatTitle(chatId, chatTile);
    if (!isUpdated) return { error: "Chat Not Found" };
  } catch (error) {
    console.log("error", error);
    return { error: "Error Happened" };
  }

  revalidatePath("/", "layout");
  return { error: null };
};
export const deleteChatAction = async (chatId: string) => {
  try {
    const isDeleted = await deleteChat(chatId);
    if (!isDeleted) return { error: "Chat Not Found" };
  } catch (error) {
    console.log("error", error);
    return { error: "Error Happened" };
  }

  revalidatePath("/", "layout");
  return { error: null };
};
