import { CircleAlert, X } from "lucide-react";

export default function ErrorBanner({
  message,
  onDismiss,
}: {
  message: string | null;
  onDismiss: () => void;
}) {
  if (!message) return null;

  return (
    <div role="alert" className="map-surface mt-2 flex items-center gap-2 rounded-2xl py-2 pr-2 pl-4 text-sm">
      <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-amber-600" />
      <span className="flex-1">{message}</span>
      <button aria-label="Dismiss message" onClick={onDismiss} className="rounded-full p-2 hover:bg-secondary">
        <X size={18} />
      </button>
    </div>
  );
}
