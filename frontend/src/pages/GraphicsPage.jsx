import { GraphicsSection } from '../components/GraphicsSection';
import { Footer } from '../components/Footer';
import { PageShell } from '../components/PageShell';
import { Pagination } from '../components/Pagination';

export function GraphicsPage() {
  return (
    <PageShell>
      <GraphicsSection />
      <Pagination page="graphics" />
      <Footer />
    </PageShell>
  );
}
