import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'glass-effect-dark py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative w-12 h-12 mr-3">
              <div className="absolute inset-0 rounded-full bg-neon-green/20 blur-lg animate-pulse-slow"></div>
              <div className="relative w-full h-full rounded-full bg-dark-900 border border-neon-green/50 flex items-center justify-center">
                <span className="text-neon-green font-bold text-xl">ME</span>
              </div>
            </div>
            <span className="text-xl font-display font-bold text-white">
              Moxin<span className="text-neon-green">Echo</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/" className="text-white hover:text-neon-green transition-colors font-medium">{t.nav.home}</Link>
            <Link href="/products" className="text-white hover:text-neon-green transition-colors font-medium">{t.nav.products}</Link>
            <Link href="/technology" className="text-white hover:text-neon-green transition-colors font-medium">{t.nav.technology}</Link>
            <Link href="/ecosystem" className="text-white hover:text-neon-green transition-colors font-medium">{t.nav.ecosystem}</Link>
            <LanguageSwitcher />
            <button className="bg-neon-green/10 hover:bg-neon-green/20 text-neon-green border border-neon-green/50 rounded-full px-6 py-2 transition-all hover:shadow-neon-sm">
              {t.nav.preOrder}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden glass-effect-dark mt-4 py-6 px-4">
          <div className="flex flex-col space-y-4">
            <Link 
              href="/" 
              className="text-white hover:text-neon-green transition-colors font-medium py-2 border-b border-dark-700"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.home}
            </Link>
            <Link 
              href="/products" 
              className="text-white hover:text-neon-green transition-colors font-medium py-2 border-b border-dark-700"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.products}
            </Link>
            <Link 
              href="/technology" 
              className="text-white hover:text-neon-green transition-colors font-medium py-2 border-b border-dark-700"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.technology}
            </Link>
            <Link 
              href="/ecosystem" 
              className="text-white hover:text-neon-green transition-colors font-medium py-2 border-b border-dark-700"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.ecosystem}
            </Link>
            <div className="py-2 border-b border-dark-700">
              <LanguageSwitcher />
            </div>
            <button className="bg-neon-green/10 text-neon-green border border-neon-green/50 rounded-full px-6 py-3 transition-all hover:shadow-neon-sm mt-4">
              {t.nav.preOrder}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;