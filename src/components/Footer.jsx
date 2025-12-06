import Link from 'next/link';
import { FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <footer className="bg-dark-900 border-t border-dark-700 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="relative w-10 h-10 mr-3">
                <div className="absolute inset-0 rounded-full bg-neon-green/20 blur-lg"></div>
                <div className="relative w-full h-full rounded-full bg-dark-900 border border-neon-green/50 flex items-center justify-center">
                  <span className="text-neon-green font-bold text-sm">ME</span>
                </div>
              </div>
              <span className="text-xl font-display font-bold text-white">
                Moxin<span className="text-neon-green">Echo</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              {t.footer.description}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-neon-green/10 hover:text-neon-green transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-neon-green/10 hover:text-neon-green transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-neon-green/10 hover:text-neon-green transition-colors">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-neon-green/10 hover:text-neon-green transition-colors">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-neon-green/10 hover:text-neon-green transition-colors">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">{t.footer.products}</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.echoBuds}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.healthBand}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.autoSystem}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.mobileApp}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.developerKit}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">{t.footer.company}</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.aboutUs}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.careers}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.press}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.blog}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.contact}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">{t.footer.support}</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.helpCenter}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.privacyPolicy}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.termsOfService}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.faqs}</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-neon-green transition-colors">{t.footer.links.warranty}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-dark-700 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Xu&Jiemin Moxin Echo. {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;