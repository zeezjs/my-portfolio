import { useState } from 'react';

export function ProfileImage({ src, alt, className = '', compact = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#202529] border hairline-border ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover grayscale-[18%] contrast-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(26,156,116,0.12),transparent_55%)]">
          <div className="text-center">
            <div className={`${compact ? 'w-12 h-12' : 'w-16 h-16'} mx-auto mb-3 border border-[#1A9C74]/50 rounded-full relative`}>
              <span className="absolute inset-2 border border-[#F7F2E7]/15 rounded-full" />
              <span className="absolute left-1/2 top-1/2 w-1 h-1 -translate-x-1/2 -translate-y-1/2 bg-[#1A9C74]" />
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A3A8AC]">
              PROFILE IMAGE / PENDING
            </p>
          </div>
        </div>
      )}
      <div className="absolute inset-x-0 top-0 h-px bg-[#F7F2E7]/20" />
      <div className="absolute bottom-3 left-3 font-mono text-[8px] uppercase tracking-[0.1em] text-[#A3A8AC]/70">
        ZEEZ / PORTRAIT
      </div>
    </div>
  );
}
