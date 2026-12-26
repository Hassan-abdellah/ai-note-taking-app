"use client";

import { memo } from "react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import "streamdown/styles.css";

const MarkDownMessageBox = memo(function Markdown({
  children,
  isStreaming,
}: {
  children: string;
  isStreaming: boolean;
}) {
  return (
    <Streamdown
      className="max-w-none wrap-break-word"
      plugins={{ code }}
      shikiTheme={["github-dark", "github-dark"]} //
      animated={{ animation: "blurIn" }}
      isAnimating={isStreaming}
    >
      {children}
    </Streamdown>
  );
});

export default MarkDownMessageBox;
