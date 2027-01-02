"use client";

import { UIMessage, useChat } from "@ai-sdk/react";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MessageScrollerProvider } from "@/components/ui/message-scroller";
import { toast } from "@/components/ui/toast";
import ResetChatButton from "./ResetChatButton";
import SendMessageForm from "./SendMessageForm";
import MessagesList from "./MessagesList";
import { DefaultChatTransport } from "ai";
import { useEffect } from "react";
import ChatActionDropdown from "./ChatActionDropdown";
import { useSidebarState } from "@/hooks/useSidebarState";
import { clsx } from "cn";

const ChatForm = ({
  id,
  title,
  isPinned,
  initialMessages,
}: {
  id: string;
  title: string;
  isPinned: boolean;
  initialMessages: UIMessage[];
}) => {
  const { isCustomToggles } = useSidebarState();
  const { status, messages, sendMessage, setMessages, error } = useChat({
    id, // 1. give the chat its id
    messages: initialMessages,
    experimental_throttle: 50, // redraw at most about 20 times a second
    transport: new DefaultChatTransport({
      prepareSendMessagesRequest: ({ id, messages }) => ({
        body: { id, messages: messages.at(-1) }, // 2. sent to /api/chat
      }),
    }),
  });
  const isBusy = status === "submitted" || status === "streaming";
  // Reset Chat
  const resetChat = () => setMessages([]);
  // send Message
  const handleSendMessage = (message: string) => sendMessage({ text: message });
  // error
  useEffect(() => {
    if (error) {
      toast.add({ type: "error", description: error?.message });
    }
  }, [error]);
  return (
    <MessageScrollerProvider>
      <div className="relative flex flex-col w-full h-full items-center justify-center gap-4">
        <Card className="h-full w-full max-w-full gap-0 bg-dark border-none rounded-none">
          <CardHeader className="gap-1 border-b border-peach">
            <CardTitle
              className={clsx("text-light-peach flex items-center gap-2", {
                "pl-4": isCustomToggles,
              })}
            >
              <span>{title ?? "New Chat"}</span>
              <ChatActionDropdown id={id} title={title} isPinned={isPinned} />
            </CardTitle>
            <CardAction>
              <ResetChatButton
                isButtonDisabled={isBusy}
                resetChat={resetChat}
              />
            </CardAction>
          </CardHeader>
          {/* List */}
          <CardContent className="flex-1 overflow-hidden p-0">
            <MessagesList isBusy={isBusy} messages={messages} />
          </CardContent>

          {/* Sending form */}
          <CardFooter className="flex-col gap-2 bg-dark border-peach">
            <SendMessageForm
              isBusy={isBusy}
              handleSendMessage={handleSendMessage}
            />
          </CardFooter>
        </Card>
      </div>
    </MessageScrollerProvider>
  );
};

export default ChatForm;
