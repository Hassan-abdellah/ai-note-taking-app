"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis, Pencil, Pin, PinOff, Trash } from "lucide-react";
import { Fragment, startTransition, useOptimistic, useState } from "react";
import { toast } from "../ui/toast";
import { pinChatActions } from "@/actions/chats.actions";
import RenameChatModal from "./RenameChatModal";
import DeleteChatModal from "./DeleteChatModal";

const ChatActionDropdown = ({
  id,
  title,
  isPinned,
}: {
  id: string;
  title: string;
  isPinned: boolean;
}) => {
  const [pinned, setOptimisticPinned] = useOptimistic(isPinned);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const toggle = () => {
    startTransition(async () => {
      const next = !pinned;
      setOptimisticPinned(next);
      const { error } = await pinChatActions(id, next);
      if (error) toast.add({ type: "error", description: error });
    });
  };
  return (
    <Fragment>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              className="bg-transparent text-gray size-2 cursor-pointer border-none hover:bg-inherit hover:text-gray aria-expanded:bg-dark-muted aria-expanded:text-gray"
            />
          }
        >
          <Ellipsis />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-dark-muted text-gray">
          <DropdownMenuGroup>
            <DropdownMenuItem
              aria-pressed={pinned}
              aria-label="Pin chat"
              className="flex items-center gap-2"
              onClick={toggle}
            >
              {isPinned ? (
                <PinOff className="rotate-45" />
              ) : (
                <Pin className="rotate-45" />
              )}
              <span>{isPinned ? "Unpin" : "Pin"}</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="flex items-center gap-2"
              onClick={() => setIsRenameModalOpen(true)}
            >
              <Pencil />
              <span>Rename</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup className="py-1">
            <DropdownMenuItem
              className="flex items-center gap-2"
              variant="destructive"
              onClick={() => setIsDeleteModalOpen(true)}
            >
              <Trash />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {isRenameModalOpen && (
        <RenameChatModal
          isModalOpen={isRenameModalOpen}
          closeModal={() => setIsRenameModalOpen(false)}
          chatId={id}
          currentChatTitle={title}
        />
      )}
      {isDeleteModalOpen && (
        <DeleteChatModal
          isModalOpen={isDeleteModalOpen}
          closeModal={() => setIsDeleteModalOpen(false)}
          chatId={id}
        />
      )}
    </Fragment>
  );
};

export default ChatActionDropdown;
