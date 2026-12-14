import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  const { setPdfModal, copiedEmail, handleCopyEmail } = usePortfolioContext();

  return (
<section id="contact" className="py-16 lg:py-20">
            <div className="mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
                04 / ABOUT, DOCUMENTS &amp; INQUIRY
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7]">
                Work together or say hello
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left Column: How I Work, PDFs, Direct Contact */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-3">
                    HOW I WORK
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#A3A8AC]">
                    I enjoy understanding how systems actually work—from a microcontroller timing
                    interrupt up to the typographic grid of an interface. Whether I am joining an
                    engineering team, building a web tool, or drafting a visual identity, I prefer
                    clear constraints, honest documentation, and steady iteration over hype.
                  </p>
                </div>

                {/* Document Cards */}
                <div className="space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
                    DIRECT DOCUMENTS
                  </p>

                  <div className="p-4 bg-[#262B2F] border hairline-border flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-medium text-[15px] text-[#F7F2E7]">
                        CV / Résumé (PDF)
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#A3A8AC] mt-0.5">
                        UPDATED NOV 2026 · 142 KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPdfModal('cv')}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 bg-[#202529] border hairline-border hairline-border-hover text-[#F7F2E7] inline-flex items-center gap-1.5"
                    >
                      VIEW
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-4 bg-[#262B2F] border hairline-border flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-medium text-[15px] text-[#F7F2E7]">
                        Graphics Portfolio (PDF)
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#A3A8AC] mt-0.5">
                        SELECTED SPECIMENS · 4.8 MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPdfModal('graphics')}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 bg-[#202529] border hairline-border hairline-border-hover text-[#F7F2E7] inline-flex items-center gap-1.5"
                    >
                      VIEW
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Direct Contact Details */}
                <div className="pt-6 border-t hairline-border space-y-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
                    DIRECT CONTACT
                  </p>

                  <div className="flex items-center justify-between p-3.5 bg-[#202529] border hairline-border">
                    <a
                      href="mailto: zeezdesign123@gmail.com"
                      className="font-mono text-[13px] text-[#F7F2E7] hover:text-[#1A9C74] transition-colors"
                    >
                      zeezdesign123@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 bg-[#262B2F] border hairline-border text-[#F7F2E7] inline-flex items-center gap-1.5"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-[#1A9C74]" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#A3A8AC]" />
                          COPY
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-5 pt-1">
                    {[
                      { label: 'GITHUB', href: 'https://github.com/zeez-labs' },
                      { label: 'SUBSTACK', href: 'https://zeez.substack.com' },
                      { label: 'LINKEDIN', href: 'https://linkedin.com' },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC] hover:text-[#F7F2E7] inline-flex items-center gap-1 transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </section>
  );
}
