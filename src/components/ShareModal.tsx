import { useEffect, useRef } from "react";
import QRCode from "react-qr-code";
import { Copy, Share2, X, Check } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import type { PinLocation } from "../types";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function ShareModal({
  onClose,
  location,
}: {
  onClose: () => void;
  location: PinLocation;
}) {
  const { copied: isCopied, copy } = useCopyToClipboard(2000);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() gives Escape, focus handling and a backdrop. It throws on some browsers if the
  // dialog is already open, which happens in StrictMode, where effects run twice.
  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  const appUrl = window.location.origin;
  const shareUrl = `${appUrl}/map?pin=${location.digiPin}`;
  const shareText = `Find my location on Bharat Pin: ${location.digiPin}`;

  const shareOnWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      shareText + " " + shareUrl
    )}`;
    window.open(url, "_blank");
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank");
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // The dialog's padding and backdrop count as the dialog itself; the card does not.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-labelledby="share-title"
      className="m-auto max-h-full w-full max-w-120 bg-transparent p-4 backdrop:bg-black/50 backdrop:backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 z-10 text-gray-500 hover:text-black bg-white/50 hover:bg-white rounded-full transition-colors"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </Button>
        <Card className="w-full shadow-2xl border-2 border-black/5">
          <CardHeader className="text-center pb-2">
            <CardTitle id="share-title" className="text-2xl font-bold tracking-tight">
              Share Location
            </CardTitle>
            <CardDescription className="text-base text-gray-600">
              Scan to view this location on Bharat Pin
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 pt-4">
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
              <QRCode
                value={shareUrl}
                size={180}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
              />
            </div>

            <div className="text-center space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Bharat PIN
              </p>
              <div className="inline-block px-4 py-1.5 bg-black text-white rounded-lg font-mono text-2xl font-bold tracking-wider">
                {location.digiPin}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full mt-2">
              <Button
                onClick={() => copy(shareUrl)}
                variant="outline"
                className="flex items-center gap-2 border-2 h-11 hover:bg-gray-50 hover:text-black transition-all"
              >
                {isCopied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {isCopied ? "Copied" : "Copy Link"}
              </Button>
              <Button
                onClick={shareOnWhatsApp}
                className="bg-black hover:bg-gray-800 text-white flex items-center gap-2 h-11 transition-all"
              >
                <Share2 className="w-4 h-4" />
                WhatsApp
              </Button>
              <Button
                onClick={shareOnTwitter}
                variant="outline"
                className="col-span-2 border-2 h-11 hover:bg-gray-50 hover:text-black transition-all flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Share on X
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </dialog>
  );
}
