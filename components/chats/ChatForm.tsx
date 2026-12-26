"use client";

import { useChat } from "@ai-sdk/react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MessageScrollerProvider } from "@/components/ui/message-scroller";
import ResetChatButton from "./ResetChatButton";
import SendMessageForm from "./SendMessageForm";
import MessagesList from "./MessagesList";

const ChatForm = () => {
  const { status, messages, sendMessage, setMessages } = useChat();
  const isBusy = status === "submitted" || status === "streaming";
  // Reset Chat
  const resetChat = () => setMessages([]);
  // send Message
  const handleSendMessage = (message: string) => sendMessage({ text: message });

  return (
    <MessageScrollerProvider>
      <div className="relative flex flex-col w-full h-full items-center justify-center gap-4">
        <Card className="h-140 w-full max-w-4xl gap-0">
          <CardHeader className="gap-1 border-b">
            <CardTitle>New Chat</CardTitle>
            <CardDescription>
              How can I Assist you in your studing or learning?
            </CardDescription>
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
          <CardFooter className="flex-col gap-2">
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
