import { BuildsSection } from '../components/BuildsSection';
import { Footer } from '../components/Footer';
import { PageShell } from '../components/PageShell';
import { Pagination } from '../components/Pagination';

export function BuildsPage() {
  return (
    <PageShell>
      <BuildsSection />
      <Pagination page="builds" />
      <Footer />
    </PageShell>
  );
}
