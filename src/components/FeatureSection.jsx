import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const FeatureSection = () => {
  const { language } = useLanguage();
  const t = translations[language];
  
  const features = t.features.items.map((item, index) => ({
    ...item,
    icon: index === 0 ? "🔒" : index === 1 ? "💰" : "⚡",
    image: index === 0 ? "/tech/privacy.png" : index === 1 ? "/tech/cost.png" : "/tech/speed.png"
  }));

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-neon-green/5 rounded-full filter blur-[100px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-4 border border-neon-green/30">
            {t.features.badge}
          </span>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-display font-bold mb-6">
            {t.features.title}
          </h2>
          <p className="text-lg text-gray-300">
            {t.features.description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-effect rounded-2xl overflow-hidden group hover:border-neon-green/50 transition-all duration-300"
            >
              <div className="p-8">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-neon-green transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-6">{feature.description}</p>
                
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-800/30">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;