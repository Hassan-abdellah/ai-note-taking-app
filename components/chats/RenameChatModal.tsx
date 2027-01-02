"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitEvent, useState } from "react";
import { toast } from "../ui/toast";
import { renameChatAction } from "@/actions/chats.actions";

import * as z from "zod";
import { Spinner } from "../ui/spinner";
const renameChatSchema = z
  .string({ error: "Title is Required" })
  .min(3, { error: "Must be at least 3 characters" })
  .max(100, { error: "Must be maximum 100 characters" });

const RenameChatModal = ({
  isModalOpen,
  closeModal,
  currentChatTitle,
  chatId,
}: {
  isModalOpen: boolean;
  closeModal: () => void;
  currentChatTitle: string;
  chatId: string;
}) => {
  const [title, setTitle] = useState(currentChatTitle);
  const [isSaving, setIsSaving] = useState(false);

  const handleRenameChat = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // validate the schema
    const results = renameChatSchema.safeParse(title);

    if (!results.success) {
      toast.add({ type: "error", description: results.error.message });
    }
    const titleToSave = results.data;
    if (!titleToSave) return;
    setIsSaving(true);
    try {
      const { error } = await renameChatAction(chatId, titleToSave);
      if (error) toast.add({ type: "error", description: error });
      else
        toast.add({
          type: "success",
          description: "Renamed Successfully",
        });

      closeModal();
    } catch (error) {
      toast.add({ type: "error", description: (error as Error)?.message });
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <form onSubmit={handleRenameChat} id="rename-chat-form">
        <DialogContent className="sm:max-w-sm bg-dark-muted text-gray px-0">
          <DialogHeader className="border-b border-gray px-2 pb-3">
            <DialogTitle>Rename Chat</DialogTitle>
          </DialogHeader>
          <FieldGroup className="px-2 py-1">
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Enter you title"
                className="focus-visible:border-peach focus-visible:ring-peach"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={!title}
              />
            </Field>
          </FieldGroup>
          <DialogFooter className="bg-dark-muted mx-0 px-2">
            <DialogClose
              render={
                <Button
                  variant="outline"
                  className="bg-dark text-white border-dark transition-colors duration-150"
                >
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              form="rename-chat-form"
              disabled={isSaving}
              className="flex items-center gap-1 bg-peach hover:bg-light-peach transition-colors duration-150 cursor-pointer px-4 py-2"
            >
              {isSaving ? (
                <>
                  <Spinner className="stroke-white" />
                  <span>Saving</span>
                </>
              ) : (
                <span>Save</span>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default RenameChatModal;
