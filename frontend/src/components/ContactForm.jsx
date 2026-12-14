import { ArrowRight, Check } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';

export function ContactForm() {
  const {
    inquiryForm,
    setInquiryForm,
    inquiryError,
    inquirySubmitted,
    setInquirySubmitted,
    inquiryLoading,
    toggleFocusChip,
    handleInquirySubmit,
  } = usePortfolioContext();

  return (
    <div className="lg:col-span-7 bg-[#262B2F] border hairline-border p-6 sm:p-8">
                {inquirySubmitted ? (
                  <div className="py-8">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-4">
                      <Check className="w-4 h-4" />
                      INQUIRY LOGGED
                    </span>
                    <h3 className="font-display font-semibold text-2xl text-[#F7F2E7] mb-3">
                      Thanks, {inquiryForm.name}.
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-[#A3A8AC] mb-6 max-w-[52ch]">
                      Your note has been recorded. I typically reply within 1–2 business days at{' '}
                      <span className="text-[#F7F2E7]">{inquiryForm.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInquirySubmitted(false);
                        setInquiryForm({
                          name: '',
                          email: '',
                          message: '',
                          focus: [],
                          timeline: '',
                          reference: '',
                        });
                      }}
                      className="font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 border hairline-border hairline-border-hover text-[#F7F2E7]"
                    >
                      Send another note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="space-y-6">
                    <div className="flex items-center justify-between border-b hairline-border pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F7F2E7]">
                        PROJECT / ROLE INQUIRY
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
                        * REQUIRED
                      </span>
                    </div>

                    {inquiryError && (
                      <div className="p-3 bg-[#1C2023] border border-[#E2A03F] font-mono text-[11px] text-[#E2A03F]">
                        {inquiryError}
                      </div>
                    )}

                    {/* Required Core Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2"
                        >
                          NAME *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={inquiryForm.name}
                          onChange={(e) =>
                            setInquiryForm({ ...inquiryForm, name: e.target.value })
                          }
                          placeholder="Ada Lovelace"
                          className="w-full px-3.5 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] placeholder:text-[#A3A8AC]/45 focus:outline-none focus:border-[#1A9C74]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2"
                        >
                          EMAIL *
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          required
                          value={inquiryForm.email}
                          onChange={(e) =>
                            setInquiryForm({ ...inquiryForm, email: e.target.value })
                          }
                          placeholder="ada@organization.com"
                          className="w-full px-3.5 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] placeholder:text-[#A3A8AC]/45 focus:outline-none focus:border-[#1A9C74]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-message"
                        className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2"
                      >
                        MESSAGE / WHAT ARE WE BUILDING? *
                      </label>
                      <textarea
                        id="inq-message"
                        rows={4}
                        required
                        value={inquiryForm.message}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, message: e.target.value })
                        }
                        placeholder="Share a quick note about the role, project, or collaboration..."
                        className="w-full px-3.5 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] placeholder:text-[#A3A8AC]/45 focus:outline-none focus:border-[#1A9C74] resize-y"
                      />
                    </div>

                    {/* Optional Flexible Context Block */}
                    <div className="pt-5 border-t hairline-border space-y-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]/80">
                        OPTIONAL — SKIP IF YOU&apos;RE NOT SURE YET
                      </p>

                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2.5">
                          PROJECT FOCUS
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {[
                            'Web / Technical Build',
                            'Graphic Design',
                            'Collaboration',
                            'Role / Hiring',
                          ].map((chip) => {
                            const selected = inquiryForm.focus.includes(chip);
                            return (
                              <button
                                key={chip}
                                type="button"
                                onClick={() => toggleFocusChip(chip)}
                                className={`font-mono text-[11px] px-3 py-1.5 border transition-colors ${
                                  selected
                                    ? 'bg-[#1A9C74]/20 border-[#1A9C74] text-[#F7F2E7]'
                                    : 'bg-[#1C2023] hairline-border text-[#A3A8AC] hover:text-[#F7F2E7]'
                                }`}
                              >
                                {chip}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="inq-timeline"
                            className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2"
                          >
                            ROUGH TIMELINE
                          </label>
                          <select
                            id="inq-timeline"
                            value={inquiryForm.timeline}
                            onChange={(e) =>
                              setInquiryForm({ ...inquiryForm, timeline: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] focus:outline-none focus:border-[#1A9C74]"
                          >
                            <option value="">Not sure / Flexible</option>
                            <option value="immediate">Immediate (within 2 weeks)</option>
                            <option value="1-2-months">1–2 months</option>
                            <option value="quarter">Next quarter</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inq-ref"
                            className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2"
                          >
                            REFERENCE LINK / BRIEF
                          </label>
                          <input
                            id="inq-ref"
                            type="text"
                            value={inquiryForm.reference}
                            onChange={(e) =>
                              setInquiryForm({ ...inquiryForm, reference: e.target.value })
                            }
                            placeholder="https://..."
                            className="w-full px-3.5 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] placeholder:text-[#A3A8AC]/45 focus:outline-none focus:border-[#1A9C74]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Solid Warm Amber Primary CTA */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={inquiryLoading}
                        className="w-full sm:w-auto font-mono text-[11px] font-semibold uppercase tracking-[0.1em] px-6 py-3 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] transition-colors inline-flex items-center justify-center gap-2"
                      >
                        {inquiryLoading ? 'Sending inquiry…' : 'Send inquiry'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
  );
}
