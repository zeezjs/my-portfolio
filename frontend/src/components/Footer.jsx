import { Link } from 'react-router-dom';
import { usePortfolioContext } from '../context/PortfolioContext';
import { ZeezWordmark } from './Brand';

export function Footer() {
  const { setPdfModal } = usePortfolioContext();

  return (
    <footer className="py-10 border-t hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <ZeezWordmark size="text-lg" />
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
          © 2026 · LEARNING IN PUBLIC. BUILDING WITH INTENT.
        </span>
      </div>
      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
        <button type="button" onClick={() => setPdfModal('cv')} className="hover:text-[#F7F2E7]">
          CV.PDF
        </button>
        <button type="button" onClick={() => setPdfModal('graphics')} className="hover:text-[#F7F2E7]">
          GRAPHICS.PDF
        </button>
        <Link to="/admin" className="hover:text-[#E2A03F]">
          ADMIN
        </Link>
      </div>
    </footer>
  );
}
