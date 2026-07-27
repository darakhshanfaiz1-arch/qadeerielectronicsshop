import { useEffect, useState } from 'react';
import logoAsset from '@/assets/qadeeri-logo.png.asset.json';

/** Elegant first-paint loading veil. Fades away once the page is ready. */
const LoadingScreen = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mesh-bg absolute inset-0" />
      <div className="relative flex flex-col items-center gap-6">
        <img src={logoAsset.url} alt="" className="h-14 w-auto animate-blur-in" />
        <div className="relative h-px w-40 overflow-hidden bg-border">
          <span className="absolute inset-y-0 left-0 w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
