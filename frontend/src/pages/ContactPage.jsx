import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { PageShell } from '../components/PageShell';
import { Pagination } from '../components/Pagination';

export function ContactPage() {
  return (
    <PageShell>
      <ContactSection />
      <Pagination page="contact" />
      <Footer />
    </PageShell>
  );
}
