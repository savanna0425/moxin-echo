import '@/styles/globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <Navbar />
      <Component {...pageProps} />
      <Footer />
    </LanguageProvider>
  );
}