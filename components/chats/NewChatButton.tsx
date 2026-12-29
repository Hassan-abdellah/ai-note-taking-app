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
      className="flex items-center gap-2 cursor-pointer"
    >
      <PlusIcon />
      <span>New Chat</span>
    </Button>
  );
};

export default NewChatButton;
