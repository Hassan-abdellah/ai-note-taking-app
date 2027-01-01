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
import { startTransition, useOptimistic } from "react";
import { toast } from "../ui/toast";
import { pinChatActions } from "@/actions/chats.actions";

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

  const toggle = () => {
    startTransition(async () => {
      const next = !pinned;
      setOptimisticPinned(next);
      try {
        await pinChatActions(id, next);
      } catch (error) {
        toast.add({ type: "error", description: "Error happened" });
      }
    });
  };
  return (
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

          <DropdownMenuItem className="flex items-center gap-2">
            <Pencil />
            <span>Rename</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup className="py-1">
          <DropdownMenuItem
            className="flex items-center gap-2"
            variant="destructive"
          >
            <Trash />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChatActionDropdown;
