import { EXPERIENCE_ENTRIES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section className="py-16 lg:py-20 border-b hairline-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2">
            02 / EXPERIENCE LEDGER
          </p>
          <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7]">
            Where the work has happened
          </h2>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
          CURRENT ENTRIES / EDITABLE
        </p>
      </div>

      {EXPERIENCE_ENTRIES.length > 0 ? (
        <div className="border-t hairline-border">
          {EXPERIENCE_ENTRIES.map((entry, index) => (
            <article
              key={entry.id}
              className="py-7 border-b hairline-border grid grid-cols-1 md:grid-cols-12 gap-5"
            >
              <div className="md:col-span-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
                {String(index + 1).padStart(2, '0')} / {entry.timeframe}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display font-semibold text-lg text-[#F7F2E7]">{entry.role}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1A9C74]">
                  {entry.organization}
                </p>
              </div>
              <ul className="md:col-span-6 space-y-2 text-[14px] leading-[1.65] text-[#A3A8AC]">
                {entry.impact.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.65em] w-1 h-1 shrink-0 bg-[#E2A03F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="p-6 border hairline-border bg-[#202529]/60">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
            EXPERIENCE ENTRIES / TO BE ADDED
          </p>
          <p className="mt-2 text-[14px] text-[#A3A8AC]">
            Add verified roles and impact points to the EXPERIENCE_ENTRIES list in
            portfolioData.js when ready.
          </p>
        </div>
      )}
    </section>
  );
}
