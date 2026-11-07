"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

const HomePage = () => {
  const [input, setInput] = useState<string>("");
  const { messages, sendMessage, status } = useChat();
  console.log("messages", messages);
  return (
    <div className="flex h-screen flex-col mx-auto max-w-2xl p-4">
      <div className="flex-1 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={message.role === "user" ? "text-right" : "text-left"}
          >
            {message.parts.map((part, i) =>
              part.type === "text" ? <span key={i}>{part.text}</span> : null,
            )}
          </div>
        ))}
      </div>

      {/* FORM */}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput("");
        }}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          className="flex-1 rounded border p-2"
        />
        <button
          type="submit"
          disabled={status !== "ready"}
          className="rounded bg-black px-4 text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default HomePage;
