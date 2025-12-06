import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const ProductSection = () => {
  const { language } = useLanguage();
  const t = translations[language];
  
  const products = t.products.items.map((item, index) => ({
    ...item,
    image: index === 0 ? "/products/earbuds.png" : index === 1 ? "/products/band.png" : index === 2 ? "/products/car.png" : "/products/phone.png"
  }));

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-dark-800 to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full filter blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-4 border border-neon-green/30">
            {t.products.badge}
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-bold mb-6">
            {t.products.title} <span className="text-neon-green text-glow">{t.products.titleHighlight}</span> {t.products.titleSuffix}
          </h2>
          <p className="text-lg text-gray-300">
            {t.products.description}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </motion.div>

        <div className="text-center mt-16">
          <button className="px-8 py-3 glass-effect border border-neon-green/50 rounded-full hover:bg-neon-green/10 transition-all flex items-center gap-2 mx-auto">
            <span>{t.products.viewAll}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neon-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;