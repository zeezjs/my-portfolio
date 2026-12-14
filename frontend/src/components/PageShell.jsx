import { usePortfolioContext } from '../context/PortfolioContext';

export function PageShell({ children }) {
  const { isLoading, apiError } = usePortfolioContext();

  return (
    <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12">
      {isLoading && (
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]" role="status">
          Loading portfolio data…
        </p>
      )}
      {apiError && (
        <p className="mt-4 p-3 border border-[#E2A03F] font-mono text-[10px] text-[#E2A03F]" role="alert">
          Portfolio API unavailable: {apiError}
        </p>
      )}
      {children}
    </div>
  );
}
