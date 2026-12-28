import { useEffect, useRef, useState } from "react";
import QRCode from "react-qr-code";
import { Check, Copy, MessageCircle, Share2, X } from "lucide-react";
import { Button } from "./ui/button";
import type { PinLocation } from "@/types";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export default function ShareModal({
  onClose,
  location,
}: {
  onClose: () => void;
  location: PinLocation;
}) {
  const { copied, copy } = useCopyToClipboard(2000);
  const [shareFailed, setShareFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const url = `${window.location.origin}/map?pin=${location.digiPin}`;
  const text = `Find this location on Bharat PIN (${location.digiPin})`;
  const share = async () => {
    setShareFailed(false);
    try {
      await navigator.share({ title: "Bharat PIN", text, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setShareFailed(true);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="share-title"
      className="m-auto max-h-[92dvh] w-[min(400px,92vw)] rounded-3xl shadow-2xl backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-5 text-center sm:p-7">
        <Button
          variant="ghost"
          size="icon-lg"
          className="absolute top-3 right-3"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
        >
          <X className="size-5" />
        </Button>
        <h2 id="share-title" className="text-xl font-semibold">Share location</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Scan to open this spot on the map.
        </p>
        <div className="mt-5 rounded-2xl bg-sky-50 py-5">
          <div className="mx-auto w-fit rounded-xl bg-white p-4">
            <QRCode value={url} size={152} fgColor="#0d111b" title="Bharat PIN map link" />
          </div>
          <p className="mt-4 font-mono text-xl font-semibold tracking-wide">
            {location.digiPin}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button
            onClick={() => copy(url)}
            className="col-span-2 h-11"
            aria-live="polite"
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Link copied" : "Copy link"}
          </Button>
          <Button asChild variant="outline" className="h-11">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Share on X
            </a>
          </Button>
          {typeof navigator.share === "function" && (
            <Button onClick={share} variant="secondary" className="col-span-2 h-11">
              <Share2 /> More sharing options
            </Button>
          )}
        </div>
        {shareFailed && (
          <p role="alert" className="mt-2 text-sm text-red-700">
            Sharing unavailable. Copy the link instead.
          </p>
        )}
      </div>
    </dialog>
  );
}
