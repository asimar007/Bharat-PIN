import { Copy, Check } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { Button } from "../ui/button";

export default function CopyPinButton({ text }: { text: string }) {
  const { copied, copy } = useCopyToClipboard(1500);

  return (
    <Button className="h-11" onClick={() => copy(text)} aria-live="polite">
      {copied ? <Check /> : <Copy />}
      {copied ? "Copied" : "Copy PIN"}
    </Button>
  );
}
