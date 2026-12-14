import { ArrowUpRight } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';
import { GraphicSlideArtwork } from './Artwork';
import { StatusBadge } from './Brand';

export function GraphicsSection() {
  const { graphics, setLightboxState } = usePortfolioContext();

  return (
<section id="graphics" className="py-16 lg:py-20 border-b hairline-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
                  02 / GRAPHIC DESIGN SPECIMENS
                </p>
                <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7]">
                  Visual identity, posters &amp; diagrams
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC]">
                SELECT ANY SPECIMEN TO INSPECT SLIDES
              </p>
            </div>

            {/* Asymmetric Specimen Grid: 1 Wide Lead + 3 Structured Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {graphics.map((piece) => {
                const isLead = piece.lead;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() =>
                      setLightboxState({ open: true, item: piece, slideIndex: 0 })
                    }
                    className={`group text-left bg-[#262B2F] border hairline-border hairline-border-hover transition-colors flex flex-col overflow-hidden focus:outline-none focus:ring-1 focus:ring-[#1A9C74] ${
                      isLead ? 'md:col-span-3 lg:grid lg:grid-cols-12' : 'md:col-span-1'
                    }`}
                  >
                    {/* Specimen Preview Canvas */}
                    <div
                      className={`dot-grid-bg border-b hairline-border overflow-hidden relative ${
                        isLead
                          ? 'lg:col-span-7 lg:border-b-0 lg:border-r aspect-[16/10]'
                          : 'aspect-[16/10]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.015]">
                        <GraphicSlideArtwork
                          type={piece.slides[0].type}
                          imageUrl={piece.slides[0].imageUrl}
                        />
                      </div>
                      <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-1 bg-[#1C2023]/90 text-[#F7F2E7] border hairline-border">
                        0{piece.slides.length} SLIDES
                      </span>
                    </div>

                    {/* Specimen Metadata */}
                    <div
                      className={`p-5 sm:p-6 flex flex-col justify-between ${
                        isLead ? 'lg:col-span-5' : 'flex-1'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[10px] tracking-[0.08em] text-[#A3A8AC]">
                            {piece.code}
                          </span>
                          <StatusBadge status={piece.status} />
                        </div>

                        <h3 className="font-display font-semibold text-[18px] sm:text-[20px] tracking-[-0.015em] text-[#F7F2E7] mb-2 group-hover:text-[#1A9C74] transition-colors">
                          {piece.title}
                        </h3>

                        <p className="text-[14px] leading-[1.6] text-[#A3A8AC] mb-4">
                          {piece.summary}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t hairline-border flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
                        <span>OPEN LIGHTBOX</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F7F2E7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
  );
}
