export function ZeezWordmark({ size = 'text-2xl', showSub = false }) {
  return (
    <div className="inline-flex flex-col">
      <div
        className={`font-display font-semibold tracking-[-0.02em] text-[#F7F2E7] leading-none inline-flex items-baseline select-none ${size}`}
      >
        <span>Zeez</span>
        <span
          aria-hidden="true"
          className="inline-block bg-[#1A9C74] ml-[0.06em]"
          style={{ width: '0.16em', height: '0.16em' }}
        />
      </div>
      {showSub && (
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#A3A8AC] mt-2">
          LABS · SYSTEMS · STUDIO
        </span>
      )}
    </div>
  );
}


export function StatusBadge({ status }) {
  const normalized = (status || '').toUpperCase();
  if (normalized === 'SHIPPED') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px] bg-[#0F6349]/40 text-[#5CE0B3] border border-[#1A9C74]/50">
        <span className="w-1.5 h-1.5 bg-[#1A9C74] inline-block" />
        SHIPPED
      </span>
    );
  }
  if (normalized === 'IN PROGRESS') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px] bg-[#E2A03F] text-[#1C2023]">
        <span className="w-1.5 h-1.5 bg-[#1C2023] inline-block" />
        IN PROGRESS
      </span>
    );
  }
  if (normalized === 'ONGOING') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px] bg-[#2451C4]/25 text-[#9BB6FF] border border-[#2451C4]/50">
        <span className="w-1.5 h-1.5 bg-[#5C85F2] inline-block" />
        ONGOING
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px] bg-transparent text-[#A3A8AC] border border-[#F7F2E7]/20">
      <span className="w-1.5 h-1.5 bg-[#A3A8AC] inline-block" />
      {normalized || 'ARCHIVED'}
    </span>
  );
}
