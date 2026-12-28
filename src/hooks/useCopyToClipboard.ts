import { useState } from "react";

/** `copied` turns true after a successful copy and back to false after `resetMs`. */
export function useCopyToClipboard(resetMs: number) {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), resetMs);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  return { copied, copy };
}
