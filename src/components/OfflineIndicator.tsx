import { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";

export default function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div role="status" className="flex-shrink-0 bg-primary text-white px-4 py-2 flex items-center justify-center gap-2 shadow-md motion-safe:animate-in motion-safe:slide-in-from-top duration-300">
      <WifiOff className="w-4 h-4" />
      <span className="text-sm font-medium">
        You are offline. Showing cached maps.
      </span>
    </div>
  );
}
