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
  const { status, messages, sendMessage, setMessages } = useChat({
    experimental_throttle: 50, // redraw at most about 20 times a second
  });
  const isBusy = status === "submitted" || status === "streaming";
  // Reset Chat
  const resetChat = () => setMessages([]);
  // send Message
  const handleSendMessage = (message: string) => sendMessage({ text: message });

  return (
    <MessageScrollerProvider>
      <div className="relative flex flex-col w-full h-full items-center justify-center gap-4">
        <Card className="h-full w-full max-w-full gap-0">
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
