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
      // Some in-app browsers block the clipboard: show the text so it can be copied by hand.
      window.prompt("Could not copy. Copy it from here:", text);
    }
  };

  return { copied, copy };
}
