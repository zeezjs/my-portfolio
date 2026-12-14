import { OverviewHero } from '../components/OverviewHero';
import { BioSection } from '../components/BioSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { Footer } from '../components/Footer';
import { PageShell } from '../components/PageShell';
import { Pagination } from '../components/Pagination';

export function OverviewPage() {
  return (
    <PageShell>
      <OverviewHero />
      <BioSection />
      <ExperienceSection />
      <Pagination page="overview" />
      <Footer />
    </PageShell>
  );
}
