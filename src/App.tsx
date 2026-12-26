import { businessConfig, getServiceBySlug } from './config/business';
import { useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const { pathname } = useRouter();
  const { pages } = businessConfig;

  if ((pathname === '/' || pathname === '/index.html') && pages.home) {
    return <HomePage />;
  }

  if (pathname === '/services' && pages.services) {
    return <ServicesPage />;
  }

  if (pathname.startsWith('/services/') && pages.serviceDetail) {
    const slug = pathname.replace('/services/', '').split('/')[0];
    const service = getServiceBySlug(slug);
    if (service) {
      return <ServiceDetailPage service={service} />;
    }
    return <NotFoundPage />;
  }

  if (pathname === '/about' && pages.about) {
    return <AboutPage />;
  }

  if (pathname === '/contact' && pages.contact) {
    return <ContactPage />;
  }

  if (pathname === '/thank-you' && pages.thankYou) {
    return <ThankYouPage />;
  }

  return <NotFoundPage />;
}
