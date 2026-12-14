import { ArrowUpRight, FileText, Layers } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/portfolioData';
import { usePortfolioContext } from '../context/PortfolioContext';
import { useWritingStatus } from '../hooks/useWritingStatus';
import { ZeezWordmark } from './Brand';

const getPath = (id) => (id === 'overview' ? '/' : `/${id}`);

export function Navigation() {
  const { pathname } = useLocation();
  const { setPdfModal } = usePortfolioContext();
  const writingStatus = useWritingStatus();

  const renderWritingBadge = () => {
    if (writingStatus === 'upcoming') {
      return (
        <span className="font-mono text-[8px] uppercase tracking-[0.06em] px-1.5 py-0.5 border border-[#A3A8AC]/30 text-[#A3A8AC]/70">
          Coming soon
        </span>
      );
    }
    if (writingStatus === 'new') {
      return (
        <span className="font-mono text-[8px] uppercase tracking-[0.06em] px-1.5 py-0.5 border border-[#1A9C74]/50 text-[#5CE0B3]">
          New
        </span>
      );
    }
    return null;
  };

  return (
    <>
{/* ====================================================================
          MOBILE / TABLET STICKY SPEC BAR
         ==================================================================== */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#1C2023]/95 backdrop-blur-sm border-b hairline-border">
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <Link to="/" className="text-left focus:outline-none">
            <ZeezWordmark size="text-xl" />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPdfModal('cv')}
              className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1.5 border hairline-border text-[#F7F2E7] hover:border-[#F7F2E7]/30 transition-colors"
            >
              CV.PDF
            </button>
            <button
              type="button"
              onClick={() => setPdfModal('graphics')}
              className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1.5 border hairline-border text-[#A3A8AC] hover:text-[#F7F2E7] transition-colors"
            >
              PORTFOLIO.PDF
            </button>
          </div>
        </div>

        {/* Compact Linear Section Nav */}
        <nav className="px-4 pb-2.5 flex items-center gap-4 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === getPath(item.id);
            const writingUpcoming = item.id === 'writing' && writingStatus === 'upcoming';
            const contents = (
              <>
                {isActive && <span className="w-1.5 h-1.5 bg-[#1A9C74] inline-block" />}
                <span>{item.num} / {item.label}</span>
                {item.id === 'writing' && renderWritingBadge()}
              </>
            );
            if (writingUpcoming) {
              return (
                <span
                  key={item.id}
                  aria-disabled="true"
                  title="Writing opens in two weeks"
                  className="shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] inline-flex items-center gap-1.5 py-1 text-[#A3A8AC]/45 cursor-not-allowed"
                >
                  {contents}
                </span>
              );
            }
            return (
              <Link
                key={item.id}
                to={getPath(item.id)}
                className={`shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] inline-flex items-center gap-1.5 py-1 transition-colors ${
                  isActive ? 'text-[#F7F2E7]' : 'text-[#A3A8AC]'
                }`}
              >
                {contents}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* ====================================================================
          DESKTOP FIXED LEFT INDEX RAIL (240px)
         ==================================================================== */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-[240px] bg-[#1C2023] border-r hairline-border z-20">
        {/* Top Wordmark */}
        <div className="px-6 pt-8 pb-7 border-b hairline-border">
          <Link to="/" className="text-left focus:outline-none">
            <ZeezWordmark size="text-[28px]" showSub />
          </Link>
        </div>

        {/* Numbered Linear Navigation */}
        <nav className="px-4 py-6 flex-1" aria-label="Primary Portfolio Sections">
          <p className="px-2 mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]/70">
            INDEX
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === getPath(item.id);
              const writingUpcoming = item.id === 'writing' && writingStatus === 'upcoming';
              const contents = (
                <>
                  <span className="flex items-center gap-2.5">
                    <span className={isActive ? 'text-[#1A9C74]' : 'text-[#A3A8AC]/60'}>
                      {item.num}
                    </span>
                    <span>/ {item.label}</span>
                  </span>
                  {item.id === 'writing'
                    ? <span className="flex items-center gap-2">{renderWritingBadge()}{isActive && <span className="w-1.5 h-1.5 bg-[#1A9C74] inline-block" />}</span>
                    : isActive && <span className="w-1.5 h-1.5 bg-[#1A9C74] inline-block" />}
                </>
              );
              if (writingUpcoming) {
                return (
                  <li key={item.id}>
                    <span
                      aria-disabled="true"
                      title="Writing opens in two weeks"
                      className="w-full text-left px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] flex items-center justify-between text-[#A3A8AC]/45 cursor-not-allowed"
                    >
                      {contents}
                    </span>
                  </li>
                );
              }
              return (
                <li key={item.id}>
                  <Link
                    to={getPath(item.id)}
                    className={`w-full text-left px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#262B2F] text-[#F7F2E7]'
                        : 'text-[#A3A8AC] hover:text-[#F7F2E7] hover:bg-[#262B2F]/40'
                    }`}
                  >
                    {contents}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Recruiter Quick Documents */}
          <div className="mt-10 pt-6 border-t hairline-border px-2">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]/70">
              DOCUMENTS
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setPdfModal('cv')}
                className="w-full flex items-center justify-between px-3 py-2 bg-[#202529] border hairline-border hairline-border-hover text-left transition-colors group"
              >
                <span className="font-mono text-[11px] tracking-[0.06em] text-[#F7F2E7] flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#1A9C74]" />
                  CV.PDF
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A8AC] group-hover:text-[#F7F2E7]" />
              </button>

              <button
                type="button"
                onClick={() => setPdfModal('graphics')}
                className="w-full flex items-center justify-between px-3 py-2 bg-[#202529] border hairline-border hairline-border-hover text-left transition-colors group"
              >
                <span className="font-mono text-[11px] tracking-[0.06em] text-[#F7F2E7] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#1A9C74]" />
                  GRAPHICS.PDF
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A8AC] group-hover:text-[#F7F2E7]" />
              </button>
            </div>
          </div>
        </nav>

      </aside>
    </>
  );
}
