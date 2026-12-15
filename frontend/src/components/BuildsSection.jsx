import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePortfolioContext } from '../context/PortfolioContext';
import { getBuildLinks } from '../utils/portfolio';
import { FeaturedBuildDiagramSVG } from './Artwork';
import { StatusBadge } from './Brand';

function BuildPreview({ build, featured = false }) {
  if (build.previewImage) {
    return (
      <img
        src={build.previewImage}
        alt={`${build.title} preview`}
        className={`w-full h-full object-cover ${featured ? '' : 'aspect-video'}`}
      />
    );
  }

  return (
    <div className="w-full h-full min-h-[220px] flex items-center justify-center p-4">
      <FeaturedBuildDiagramSVG />
    </div>
  );
}

function BuildActions({ build, compact = false }) {
  const { repoUrl, liveUrl } = getBuildLinks(build);

  return (
    <>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
          className={`font-mono uppercase tracking-[0.08em] text-[#F7F2E7] hover:text-[#1A9C74] inline-flex items-center gap-1.5 transition-colors ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          Live Site
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
      {repoUrl && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
          className={`font-mono uppercase tracking-[0.08em] text-[#A3A8AC] hover:text-[#F7F2E7] inline-flex items-center gap-1.5 transition-colors ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          Code Repo
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </>
  );
}

function TechnologyList({ technologies, compact = false }) {
  return (
    <div className={`flex flex-wrap ${compact ? 'gap-1.5' : 'gap-2'}`}>
      {technologies.map((technology) => (
        <span
          key={technology}
          className={`font-mono uppercase tracking-[0.08em] bg-[#202529] text-[#A3A8AC] border hairline-border ${
            compact ? 'text-[10px] px-2 py-0.5' : 'text-[10px] px-2 py-1'
          }`}
        >
          {technology}
        </span>
      ))}
    </div>
  );
}

function BuildCard({ build, featured = false, openDetails }) {
  if (featured) {
    return (
      <article
        onClick={() => openDetails(build)}
        className="bg-[#262B2F] border hairline-border hairline-border-hover transition-colors grid grid-cols-1 lg:grid-cols-12 cursor-pointer"
      >
        <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#A3A8AC]">
                {build.code} · FEATURED BUILD
              </span>
              <StatusBadge status={build.status} />
            </div>

            <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#F7F2E7] mb-3">
              {build.title}
            </h3>
            <p className="text-[15px] leading-[1.65] text-[#A3A8AC] mb-6 max-w-[60ch]">
              {build.summary}
            </p>
            <TechnologyList technologies={build.technologies || build.tags || []} />
          </div>

          <div className="pt-5 mt-8 border-t hairline-border flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                openDetails(build);
              }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] px-4 py-2 bg-[#F7F2E7] text-[#1C2023] hover:bg-[#e5dfd2] transition-colors inline-flex items-center gap-2"
            >
              View project
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <BuildActions build={build} />
          </div>
        </div>

        <div className="lg:col-span-5 duotone-cobalt border-t lg:border-t-0 lg:border-l hairline-border min-h-[220px] overflow-hidden">
          <BuildPreview build={build} featured />
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => openDetails(build)}
      className="bg-[#262B2F] border hairline-border hairline-border-hover transition-colors flex flex-col overflow-hidden cursor-pointer"
    >
      {build.previewImage && (
        <div className="border-b hairline-border">
          <BuildPreview build={build} />
        </div>
      )}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="font-mono text-[11px] tracking-[0.08em] text-[#A3A8AC]">
              {build.code}
            </span>
            <StatusBadge status={build.status} />
          </div>
          <h3 className="font-display font-semibold text-[19px] tracking-[-0.015em] text-[#F7F2E7] mb-2.5">
            {build.title}
          </h3>
          <p className="text-[14.5px] leading-[1.65] text-[#A3A8AC] mb-5">
            {build.summary}
          </p>
          <TechnologyList technologies={build.technologies || build.tags || []} compact />
        </div>

        <div className="pt-4 mt-6 border-t hairline-border flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              openDetails(build);
            }}
            className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F7F2E7] hover:text-[#1A9C74] inline-flex items-center gap-1.5 transition-colors"
          >
            View project
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <div className="flex flex-wrap gap-3">
            <BuildActions build={build} compact />
          </div>
        </div>
      </div>
    </article>
  );
}

function CategorySection({ category, builds, openDetails }) {
  const isEmbedded = category === 'embedded';
  const featured = isEmbedded ? null : builds.find((build) => build.featured) || builds[0];
  const remaining = featured ? builds.filter((build) => build.id !== featured.id) : builds;

  return (
    <section className="mb-14 last:mb-0">
      <div className="flex items-end justify-between gap-4 mb-6 pb-4 border-b hairline-border">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74] mb-2">
            {isEmbedded ? '02 / EMBEDDED SYSTEMS' : '01 / WEB BUILDS'}
          </p>
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#F7F2E7]">
            {isEmbedded ? 'Hardware & embedded work' : 'Web products & technical tools'}
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
          {String(builds.length).padStart(2, '0')} ITEMS
        </span>
      </div>

      {builds.length === 0 ? (
        <div className="p-6 sm:p-8 border hairline-border bg-[#202529]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#E2A03F] mb-2">
              IN PROGRESS
            </p>
            <h4 className="font-display font-semibold text-lg text-[#F7F2E7]">
              {isEmbedded ? 'Embedded builds are being assembled.' : 'Web builds are being assembled.'}
            </h4>
            <p className="mt-2 text-[14px] text-[#A3A8AC] max-w-[56ch]">
              {isEmbedded
                ? 'Firmware, hardware interfaces, and telemetry projects will appear here as they move from the bench into documented releases.'
                : 'Web applications, technical tools, and browser-based systems will appear here as they are documented and released.'}
            </p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] px-3 py-2 border hairline-border text-[#A3A8AC]">
            EMPTY ARCHIVE
          </span>
        </div>
      ) : (
        <div className="space-y-6">
          {featured && <BuildCard build={featured} featured openDetails={openDetails} />}
          {remaining.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {remaining.map((build) => (
                <BuildCard key={build.id} build={build} openDetails={openDetails} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function BuildsSection() {
  const { builds, setActiveCaseStudy } = usePortfolioContext();
  const normalizedBuilds = builds.map((build) => ({
    ...build,
    category: build.category === 'embedded' ? 'embedded' : 'web',
  }));
  const webBuilds = normalizedBuilds.filter((build) => build.category === 'web');
  const embeddedBuilds = normalizedBuilds.filter((build) => build.category === 'embedded');

  return (
    <section id="builds" className="py-16 lg:py-20 border-b hairline-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-2">
            01 / TECHNICAL BUILDS
          </p>
          <h2 className="font-display font-semibold text-2xl sm:text-[30px] tracking-[-0.02em] text-[#F7F2E7]">
            Selected engineering work
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC]">
          {String(builds.length).padStart(2, '0')} ITEMS · LINEAR ARCHIVE
        </p>
      </div>

      <CategorySection category="web" builds={webBuilds} openDetails={setActiveCaseStudy} />
      <CategorySection category="embedded" builds={embeddedBuilds} openDetails={setActiveCaseStudy} />
    </section>
  );
}
