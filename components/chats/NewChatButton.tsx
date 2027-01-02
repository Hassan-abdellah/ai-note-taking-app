"use client";

import { PlusIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

const NewChatButton = () => {
  const router = useRouter();

  return (
    <Button
      type="button"
      onClick={() => router.push(`/chat/${crypto.randomUUID()}`)}
      className="flex items-center justify-start gap-2 cursor-pointer w-full bg-transparent hover:bg-dark-muted px-1"
    >
      <PlusIcon />
      <span>New Chat</span>
    </Button>
  );
};

export default NewChatButton;
