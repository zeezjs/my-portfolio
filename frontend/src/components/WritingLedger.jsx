import { ArrowUpRight } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';
import { useWritingStatus } from '../hooks/useWritingStatus';

export function WritingLedger() {
  const { writing } = usePortfolioContext();
  const writingStatus = useWritingStatus();

  if (writingStatus === 'upcoming') {
    return (
      <section id="writing" className="py-16 lg:py-20 border-b hairline-border">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
          03 / WRITING &amp; FIELD NOTES
        </p>
        <div className="max-w-2xl p-6 sm:p-8 border border-[#E2A03F]/45 bg-[#262B2F] mt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E2A03F]">
            Coming soon · launching in 2 weeks
          </span>
          <h1 className="font-display font-semibold text-2xl sm:text-3xl text-[#F7F2E7] mt-3">
            Field notes are being prepared.
          </h1>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#A3A8AC]">
            Writing and Substack previews will be available here when this section launches.
          </p>
        </div>
      </section>
    );
  }

  return (
<section id="writing" className="py-16 lg:py-20 border-b hairline-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
                  03 / WRITING &amp; FIELD NOTES
                </p>
                <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7]">
                  Substack previews
                </h2>
              </div>
              <a
                href="https://zeez.substack.com"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1A9C74] hover:text-[#F7F2E7] inline-flex items-center gap-1.5 transition-colors"
              >
                VIEW ALL ON SUBSTACK
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Hairline-Divided Horizontal Ledger */}
            <div className="border-t hairline-border">
              {writing.map((post) => (
                <article
                  key={post.id}
                  className="py-6 border-b hairline-border grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start hover:bg-[#262B2F]/40 px-3 -mx-3 transition-colors"
                >
                  <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[#A3A8AC]">
                      {post.code} · {post.date}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 bg-[#202529] text-[#5CE0B3] border hairline-border">
                      {post.topic}
                    </span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-display font-semibold text-[18px] tracking-[-0.015em] text-[#F7F2E7] mb-1.5">
                      {post.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#A3A8AC] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right flex md:justify-end items-center pt-1">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F7F2E7] hover:text-[#E2A03F] inline-flex items-center gap-1.5 transition-colors"
                    >
                      Read on Substack
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
  );
}
