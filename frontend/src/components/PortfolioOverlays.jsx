import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';
import { getBuildLinks } from '../utils/portfolio';
import { StatusBadge, ZeezWordmark } from './Brand';
import { GraphicSlideArtwork } from './Artwork';

function BuildDetailPreview({ build }) {
  if (build.previewImage) {
    return (
      <img
        src={build.previewImage}
        alt={`${build.title} preview`}
        className="w-full aspect-video object-cover border hairline-border mb-8"
      />
    );
  }

  return (
    <div className="w-full aspect-video duotone-cobalt border hairline-border mb-8 p-4">
      <GraphicSlideArtwork type="diagram-nodes" />
    </div>
  );
}

function BuildDetailLinks({ build }) {
  const { repoUrl, liveUrl } = getBuildLinks(build);

  return (
    <div className="flex flex-wrap gap-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] inline-flex items-center gap-2"
        >
          Open live site
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
      {repoUrl && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] uppercase tracking-[0.08em] px-5 py-2.5 border hairline-border text-[#F7F2E7] hover:border-[#F7F2E7]/30 inline-flex items-center gap-2"
        >
          Open code repo
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

export function PortfolioOverlays() {
  const {
    activeCaseStudy,
    setActiveCaseStudy,
    lightboxState,
    setLightboxState,
    closeLightbox,
    stepSlide,
    pdfModal,
    setPdfModal,
  } = usePortfolioContext();
  return (
    <>
{/* ====================================================================
          SLIDE-OVER CASE STUDY READER PANEL
         ==================================================================== */}
      {activeCaseStudy && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1C2023]/80 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${activeCaseStudy.title}`}
        >
          <div
            className="flex-1"
            onClick={() => setActiveCaseStudy(null)}
            aria-hidden="true"
          />
          <div className="w-full max-w-2xl bg-[#1C2023] border-l hairline-border h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b hairline-border mb-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#A3A8AC]">
                    {activeCaseStudy.code} / PROJECT DETAIL
                  </span>
                  <StatusBadge status={activeCaseStudy.status} />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="p-2 border hairline-border text-[#A3A8AC] hover:text-[#F7F2E7]"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#F7F2E7] mb-4">
                {activeCaseStudy.title}
              </h2>

              <BuildDetailPreview build={activeCaseStudy} />

              {(activeCaseStudy.technologies || activeCaseStudy.tags || []).length > 0 && (
                <div className="mb-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
                    TECHNOLOGY STACK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(activeCaseStudy.technologies || activeCaseStudy.tags || []).map((technology) => (
                      <span
                        key={technology}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-1 bg-[#202529] border hairline-border text-[#A3A8AC]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeCaseStudy.caseStudy ? (
                <>
              <div className="grid grid-cols-2 gap-4 p-4 bg-[#202529] border hairline-border mb-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
                    ROLE
                  </p>
                  <p className="text-[14px] text-[#F7F2E7] mt-1">
                    {activeCaseStudy.caseStudy.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
                    TIMEFRAME
                  </p>
                  <p className="text-[14px] text-[#F7F2E7] mt-1">
                    {activeCaseStudy.caseStudy.timeframe}
                  </p>
                </div>
              </div>

              <div className="space-y-8 text-[15px] leading-[1.7] text-[#A3A8AC]">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2.5">
                    01 / OVERVIEW
                  </h3>
                  <p>{activeCaseStudy.caseStudy.overview}</p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2.5">
                    02 / ARCHITECTURE &amp; CONSTRAINTS
                  </h3>
                  <ul className="space-y-2.5">
                    {activeCaseStudy.caseStudy.architecture.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 bg-[#1A9C74] mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-[#262B2F] border-l-2 border-[#E2A03F]">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#E2A03F] mb-2">
                    03 / DEBUGGING &amp; FIELD NOTES
                  </h3>
                  <p className="text-[#F7F2E7]/90 text-[14.5px]">
                    {activeCaseStudy.caseStudy.fieldNotes}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2.5">
                    04 / OUTCOMES
                  </h3>
                  <ul className="space-y-2">
                    {activeCaseStudy.caseStudy.outcomes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-[11px] text-[#1A9C74] mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
                </>
              ) : (
                <div className="space-y-8 text-[15px] leading-[1.7] text-[#A3A8AC]">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2.5">
                      01 / PROJECT SUMMARY
                    </h3>
                    <p>{activeCaseStudy.summary}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2.5">
                      02 / TECHNOLOGY STACK
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(activeCaseStudy.technologies || activeCaseStudy.tags || []).map((technology) => (
                        <span
                          key={technology}
                          className="font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-1 bg-[#202529] border hairline-border"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-10 pt-6 border-t hairline-border flex flex-wrap items-center justify-between gap-4">
              <BuildDetailLinks build={activeCaseStudy} />
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC] hover:text-[#F7F2E7]"
              >
                CLOSE [ESC]
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          FULL-SCREEN MULTI-SLIDE GRAPHIC LIGHTBOX OVERLAY
         ==================================================================== */}
      {lightboxState.open && lightboxState.item && (
        <div
          className="fixed inset-0 z-50 bg-[#1C2023]/98 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`Graphic specimen viewer: ${lightboxState.item.title}`}
        >
          {/* Top Bar */}
          <div className="px-5 sm:px-8 py-4 border-b hairline-border flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74]">
                {lightboxState.item.code}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F7F2E7]">
                SLIDE {String(lightboxState.slideIndex + 1).padStart(2, '0')} /{' '}
                {String(lightboxState.item.slides.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              className="font-mono text-[11px] uppercase tracking-[0.08em] px-3 py-1.5 border hairline-border text-[#A3A8AC] hover:text-[#F7F2E7] inline-flex items-center gap-2"
            >
              CLOSE [ESC]
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Main Lightbox Grid */}
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
            {/* Center-Left Slide Stage */}
            <div className="lg:col-span-8 p-5 sm:p-8 flex flex-col justify-between dot-grid-bg">
              <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-3xl aspect-[16/10] border hairline-border bg-[#202529] overflow-hidden">
                  <GraphicSlideArtwork
                    type={lightboxState.item.slides[lightboxState.slideIndex].type}
                    imageUrl={lightboxState.item.slides[lightboxState.slideIndex].imageUrl}
                  />
                </div>
              </div>

              {/* Controls & Slide Indicators */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 max-w-3xl w-full mx-auto">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    className="font-mono text-[11px] uppercase tracking-[0.08em] px-3.5 py-2 bg-[#262B2F] border hairline-border hairline-border-hover text-[#F7F2E7] inline-flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    PREV
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    className="font-mono text-[11px] uppercase tracking-[0.08em] px-3.5 py-2 bg-[#262B2F] border hairline-border hairline-border-hover text-[#F7F2E7] inline-flex items-center gap-1.5"
                  >
                    NEXT
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Clickable Slide Indicators */}
                <div className="flex items-center gap-2">
                  {lightboxState.item.slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        setLightboxState((prev) => ({ ...prev, slideIndex: idx }))
                      }
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 transition-all ${
                        idx === lightboxState.slideIndex
                          ? 'w-7 bg-[#1A9C74]'
                          : 'w-2.5 bg-[#F7F2E7]/25 hover:bg-[#F7F2E7]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right-Hand Spec & Notes Sidebar */}
            <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l hairline-border bg-[#202529] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="mb-3">
                    <StatusBadge status={lightboxState.item.status} />
                  </div>
                  <h2 className="font-display font-semibold text-2xl tracking-[-0.02em] text-[#F7F2E7]">
                    {lightboxState.item.title}
                  </h2>
                </div>

                <div className="p-4 bg-[#1C2023] border-l-2 border-[#1A9C74]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74] mb-1.5">
                    CURRENT SLIDE NOTE
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[#F7F2E7]">
                    {lightboxState.item.slides[lightboxState.slideIndex].caption}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t hairline-border">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-1">
                      DELIVERABLE / FORMAT
                    </p>
                    <p className="text-[14px] text-[#F7F2E7]">
                      {lightboxState.item.deliverable}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-1">
                      TOOLS &amp; TYPEFACES
                    </p>
                    <p className="text-[14px] text-[#F7F2E7]">
                      {lightboxState.item.tools}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-1">
                      PROJECT INTENT
                    </p>
                    <p className="text-[14px] leading-[1.65] text-[#A3A8AC]">
                      {lightboxState.item.intent}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-8 pt-4 border-t hairline-border font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]/70">
                USE ← / → KEYS TO CYCLE SLIDES
              </p>
            </aside>
          </div>
        </div>
      )}

      {/* ====================================================================
          PDF DOCUMENT PREVIEW MODAL (CV & GRAPHICS PORTFOLIO)
         ==================================================================== */}
      {pdfModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1C2023]/85 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-[#262B2F] border hairline-border">
            <div className="px-6 py-4 border-b hairline-border flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74]">
                {pdfModal === 'cv' ? 'DOCUMENT · CV.PDF' : 'DOCUMENT · GRAPHICS_PORTFOLIO.PDF'}
              </span>
              <button
                type="button"
                onClick={() => setPdfModal(null)}
                className="p-1 text-[#A3A8AC] hover:text-[#F7F2E7]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {pdfModal === 'cv' ? (
                <>
                  <div className="p-5 bg-[#1C2023] border hairline-border space-y-3">
                    <div className="flex items-center justify-between">
                      <ZeezWordmark size="text-xl" />
                      <span className="font-mono text-[10px] text-[#A3A8AC]">CV / 2026</span>
                    </div>
                    <p className="text-[14px] text-[#A3A8AC] leading-[1.6]">
                      Software Engineer, Embedded Explorer &amp; Graphic Designer. Focused on
                      high-craft web interfaces, hardware-adjacent tooling, and scientific
                      minimalist brand systems.
                    </p>
                    <div className="pt-2 border-t hairline-border font-mono text-[10px] text-[#A3A8AC] space-y-1">
                      <p>CORE: REACT · TYPESCRIPT · C++ / ESP32 · FIGMA · DESIGN SYSTEMS</p>
                      <p>CONTACT: HELLO@ZEEZ.BUILD · LAGOS / REMOTE</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-5 bg-[#1C2023] border hairline-border space-y-3">
                  <p className="font-display font-semibold text-lg text-[#F7F2E7]">
                    Zeez — Selected Graphic Design Portfolio (2024–2026)
                  </p>
                  <p className="text-[14px] text-[#A3A8AC] leading-[1.6]">
                    A curated 18-page PDF compilation covering visual identity guidelines,
                    modular Swiss poster series, technical monograph spreads, and vector
                    diagramming systems.
                  </p>
                  <p className="font-mono text-[10px] text-[#1A9C74]">
                    FORMAT: A4 LANDSCAPE · 4.8 MB · HIGH-RES VECTOR PDF
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPdfModal(null)}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2 border hairline-border text-[#A3A8AC] hover:text-[#F7F2E7]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] inline-flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
