"use client";
import { Trash2Icon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { toast } from "../ui/toast";
import { deleteChatAction } from "@/actions/chats.actions";
import { Spinner } from "../ui/spinner";

const DeleteChatModal = ({
  isModalOpen,
  closeModal,
  chatId,
}: {
  isModalOpen: boolean;
  closeModal: () => void;
  chatId: string;
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteChat = async () => {
    if (!chatId) return;
    setIsDeleting(true);
    try {
      const { error } = await deleteChatAction(chatId);
      if (error) toast.add({ type: "error", description: error });
      else toast.add({ type: "success", description: "Deleted Successfully" });

      closeModal();
    } catch (error) {
      toast.add({ type: "error", description: (error as Error)?.message });
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <AlertDialog open={isModalOpen} onOpenChange={closeModal}>
      <AlertDialogContent size="sm" className="bg-dark-muted text-gray">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete chat?</AlertDialogTitle>
          <AlertDialogDescription className="text-gray-300">
            This will permanently delete this chat conversation. delete any
            memories saved during this chat.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="bg-dark-muted text-gray">
          <AlertDialogCancel
            variant="outline"
            className="cursor-pointer bg-dark border-dark"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            className="cursor-pointer"
            onClick={() => handleDeleteChat()}
          >
            {isDeleting ? (
              <>
                <Spinner />
                <span>Deleting</span>
              </>
            ) : (
              <span>Delete</span>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteChatModal;
