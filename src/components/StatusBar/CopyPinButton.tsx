import { Copy, Check } from "lucide-react";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";

export default function CopyPinButton({ text }: { text: string }) {
  const { copied, copy } = useCopyToClipboard(1200);

  return (
    <button
      onClick={() => copy(text)}
      className="px-3 py-2 bg-black text-white rounded-md text-sm flex gap-2 items-center hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 min-h-[40px] touch-manipulation"
      aria-label={copied ? "PIN copied to clipboard" : "Copy PIN to clipboard"}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          Quick Copy
        </>
      )}
    </button>
  );
}
