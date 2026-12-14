import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/portfolioData';

const getPath = (id) => (id === 'overview' ? '/' : `/${id}`);

export function Pagination({ page }) {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === page);
  const previousPage = NAV_ITEMS[currentIndex - 1];
  const nextPage = NAV_ITEMS[currentIndex + 1];

  return (
    <nav
      aria-label="Page pagination"
      className="py-8 border-t hairline-border flex items-center justify-between gap-4"
    >
      {previousPage ? (
        <Link
          to={getPath(previousPage.id)}
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC] hover:text-[#F7F2E7] inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous: {previousPage.label}
        </Link>
      ) : (
        <span />
      )}

      {nextPage && (
        <Link
          to={getPath(nextPage.id)}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-3 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] inline-flex items-center gap-2 transition-colors"
        >
          Next: {nextPage.label}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </nav>
  );
}
