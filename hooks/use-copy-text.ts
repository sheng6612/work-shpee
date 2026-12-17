"use client";

import { useState } from "react";

export function useCopyText(resetDelayMs = 1500) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error("複製失敗:", error);

      // Clipboard API 不可用時的 fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(key);
    setTimeout(() => {
      setCopied(null);
    }, resetDelayMs);
  };

  return { copied, copyText };
}
