import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolioContext } from '../context/PortfolioContext';
import profileHeroImage from '../assets/profile-hero.jpg';
import { ProfileImage } from './ProfileImage';

const ROLES = [
  { text: 'A computer scientist', hold: 3800, emphasized: true },
  { text: 'A web developer', hold: 1800 },
  { text: 'A brand designer', hold: 1800 },
  { text: 'An embedded systems developer', hold: 1800 },
];

export function OverviewHero() {
  const navigate = useNavigate();
  const { setPdfModal } = usePortfolioContext();
  const [reducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(() =>
    reducedMotion ? ROLES[0].text : '',
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const role = ROLES[roleIndex];
    let timer;

    if (!deleting && displayText === role.text) {
      timer = window.setTimeout(() => setDeleting(true), role.hold);
    } else if (deleting && displayText.length === 0) {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % ROLES.length);
      }, 0);
    } else {
      timer = window.setTimeout(() => {
        setDisplayText((current) =>
          deleting
            ? role.text.slice(0, Math.max(0, current.length - 1))
            : role.text.slice(0, current.length + 1),
        );
      }, deleting ? 32 : 58);
    }

    return () => window.clearTimeout(timer);
  }, [deleting, displayText, reducedMotion, roleIndex]);

  return (
    <section
      id="overview"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b hairline-border dot-grid-bg hero-tech-grid"
    >
      <div className="hero-scan-line absolute inset-y-0 left-0 w-[22%] border-r border-[#1A9C74]/30 bg-gradient-to-r from-transparent via-[#1A9C74]/10 to-transparent pointer-events-none" />
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1A9C74] mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#1A9C74] inline-block" />
            SPEC 00 — PERSONAL TECHNOLOGY &amp; VISUAL DESIGN
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-[-0.025em] text-[#F7F2E7] mb-4">
            <span className="block font-semibold mb-2">Hey, I'm Zeez.</span>
            <span
              className={`block min-h-[2.25em] sm:min-h-[1.18em] lg:min-h-[1.18em] ${
                ROLES[roleIndex].emphasized ? 'font-extrabold' : 'font-medium'
              }`}
              aria-live="polite"
            >
              {displayText}
              <span className="typewriter-cursor inline-block w-[0.08em] h-[0.82em] ml-1 align-[-0.04em] bg-[#1A9C74]" aria-hidden="true" />
            </span>
          </h1>

          <p className="font-display font-semibold text-lg sm:text-xl text-[#E2A03F] mb-5">
            Learning in public. Building with intent.
          </p>

          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#A3A8AC] max-w-[64ch]">
            I'm a software developer and multidisciplinary builder exploring the intersection of software engineering, embedded systems, and visual design. I build practical digital solutions, experiment with emerging technologies, and approach every project with a balance of technical thinking and creative problem-solving.

            This portfolio is a collection of things I've built, things I'm exploring, and lessons learned along the way. A record of ideas turned into working solutions.
          </p>
        </div>

        <div className="lg:col-span-4">
          <ProfileImage
            src={profileHeroImage}
            alt="Portrait of Zeez"
            className="aspect-[4/5] min-h-[320px]"
          />
        </div>
      </div>

      <div className="relative mt-12 grid grid-cols-1 md:grid-cols-3 border hairline-border bg-[#202529]/90">
        <div className="p-5 border-b md:border-b-0 md:border-r hairline-border">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
            DISCIPLINES
          </p>
          <p className="font-display font-medium text-[15px] text-[#F7F2E7]">
            Web Development · Embedded Systems · Graphic Design
          </p>
        </div>

        <div className="p-5 border-b md:border-b-0 md:border-r hairline-border">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
            AVAILABILITY
          </p>
          <p className="font-display font-medium text-[15px] text-[#F7F2E7] flex items-center gap-2">
            <span className="w-2 h-2 bg-[#1A9C74] inline-block" />
            Open to roles &amp; select collaborations
          </p>
        </div>

        <div className="p-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2.5 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] transition-colors inline-flex items-center gap-1.5"
          >
            Start an inquiry
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/builds')}
            className="font-mono text-[11px] uppercase tracking-[0.08em] px-3.5 py-2.5 border hairline-border hairline-border-hover text-[#F7F2E7] transition-colors inline-flex items-center gap-1.5"
          >
            Explore work
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPdfModal('cv')}
            className="font-mono text-[11px] uppercase tracking-[0.08em] px-3 py-2.5 border hairline-border hairline-border-hover text-[#A3A8AC] hover:text-[#F7F2E7] transition-colors inline-flex items-center gap-1"
          >
            CV PDF
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
