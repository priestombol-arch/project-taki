import { useEffect, useState, type ReactNode } from 'react';
import { WifiOff } from 'lucide-react';
import { Navigation } from './Navigation';

export function AppShell({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col lg:flex-row">
      <Navigation />
      <main className="flex-1 lg:pl-[252px] pb-24 lg:pb-12">
        {!isOnline && (
          <div
            role="status"
            className="bg-status-warning/15 border-b border-status-warning/30 px-4 py-2 text-xs text-status-warning flex items-center justify-center gap-2"
          >
            <WifiOff className="h-3.5 w-3.5 shrink-0" />
            <span>
              You appear to be offline. Changes and screenshot uploads will resume when your
              connection returns.
            </span>
          </div>
        )}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
