import { ProfileImage } from './ProfileImage';
import profileBioImage from '../assets/profile-bio.jpg';

export function BioSection() {
  return (
    <section className="py-16 lg:py-20 border-b hairline-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-4">
          <ProfileImage
            src={profileBioImage}
            alt="Zeez in an editorial portrait"
            className="min-h-[340px] lg:min-h-full"
            compact
          />
        </div>

        <div className="lg:col-span-8 bg-[#262B2F] border hairline-border p-6 sm:p-8 lg:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74] mb-3">
            01 / BIOGRAPHY
          </p>
          <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7] mb-5">
            Engineering systems. Designing clarity.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px] leading-[1.75] text-[#A3A8AC]">
            <p>
              I’m Zeez, a computer scientist and independent builder working across web
              development, embedded systems, and brand design.
            </p>
            <p>
              I’m most interested in the point where technical constraints become design
              decisions—building useful tools, documenting what I learn, and keeping every
              system understandable.
            </p>
          </div>
          <div className="mt-8 pt-5 border-t hairline-border grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              ['FOCUS', 'Systems & Interfaces'],
              ['METHOD', 'Build · Test · Document'],
              ['LOCATION', 'Available Worldwide'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#A3A8AC]">{label}</p>
                <p className="mt-1 font-mono text-[11px] text-[#F7F2E7]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
