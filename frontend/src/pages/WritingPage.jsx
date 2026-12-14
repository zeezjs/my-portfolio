import { WritingLedger } from '../components/WritingLedger';
import { Footer } from '../components/Footer';
import { PageShell } from '../components/PageShell';
import { Pagination } from '../components/Pagination';

export function WritingPage() {
  return (
    <PageShell>
      <WritingLedger />
      <Pagination page="writing" />
      <Footer />
    </PageShell>
  );
}
