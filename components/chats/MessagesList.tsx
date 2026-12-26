import { Fragment } from "react";
import EmptyChat from "./EmptyChat";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Message, MessageContent } from "../ui/message";
import { Bubble, BubbleContent } from "../ui/bubble";

import MarkDownMessageBox from "./MarkDownMessageBox";
import { UIMessage } from "@ai-sdk/react";

const MessagesList = ({
  isBusy,
  messages,
}: {
  isBusy: boolean;
  messages: UIMessage[];
}) => {
  console.log(
    "messages",
    messages.filter((message) => message.role !== "user"),
  );
  return (
    <Fragment>
      {messages.length === 0 ? (
        <EmptyChat />
      ) : (
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent
              aria-busy={isBusy}
              className="p-(--card-spacing)"
            >
              {messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  <Fragment>
                    {message.role === "user" ? (
                      <Fragment>
                        {message.parts.map((part, i) =>
                          part.type === "text" ? (
                            <Message key={i}>
                              <MessageContent>
                                <Bubble align="end">
                                  <BubbleContent>{part.text}</BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          ) : null,
                        )}
                      </Fragment>
                    ) : (
                      <Fragment>
                        {message.parts.map((part, i) =>
                          part.type === "text" ? (
                            <MarkDownMessageBox
                              key={i}
                              isStreaming={part.state === "streaming"}
                            >
                              {part.text}
                            </MarkDownMessageBox>
                          ) : null,
                        )}
                      </Fragment>
                    )}
                  </Fragment>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      )}
    </Fragment>
  );
};

export default MessagesList;
