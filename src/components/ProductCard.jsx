import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const ProductCard = ({ product }) => {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="glass-effect rounded-2xl overflow-hidden group"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-xs font-medium border border-neon-green/30">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-neon-green transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 mb-4">{product.description}</p>
        
        <div className="space-y-2 mb-6">
          {product.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neon-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold">{product.price === 'Free' || product.price === '免费' ? (language === 'zh' ? '免费' : 'Free') : `$${product.price}`}</span>
          <button className="px-4 py-2 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/30 hover:bg-neon-green/20 transition-colors">
            {t.products.preOrder}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;