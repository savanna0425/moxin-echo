import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const TechShowcase = () => {
  const { language } = useLanguage();
  const t = translations[language];
  
  const technologies = t.tech.items;

  return (
    <section className="py-24 relative bg-dark-800 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(57,255,20,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-neon-green/5 rounded-full filter blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Technology image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-neon-green/20 to-transparent rounded-3xl blur-3xl opacity-30 animate-pulse-slow"></div>
            <div className="relative glass-effect rounded-3xl p-6 border border-neon-green/20 backdrop-blur-xl">
              <Image
                src="/tech/architecture.png"
                alt="Moxin Echo Technology Architecture"
                width={600}
                height={600}
                className="w-full h-auto rounded-2xl"
              />
              <Image
                src="/tech/security.png"
                alt="Moxin Echo Technology Architecture"
                width={600}
                height={600}
                className="w-full h-auto rounded-2xl"
              />
              
              {/* Technical highlights */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="glass-effect-dark rounded-xl p-4 text-center">
                  <div className="text-neon-green text-2xl font-bold mb-1">7B</div>
                  <div className="text-xs text-gray-400">{t.tech.parameters}</div>
                </div>
                <div className="glass-effect-dark rounded-xl p-4 text-center">
                  <div className="text-neon-green text-2xl font-bold mb-1">2.3GB</div>
                  <div className="text-xs text-gray-400">{t.tech.modelSize}</div>
                </div>
                <div className="glass-effect-dark rounded-xl p-4 text-center">
                  <div className="text-neon-green text-2xl font-bold mb-1">100ms</div>
                  <div className="text-xs text-gray-400">{t.tech.responseTime}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technology content */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-4 border border-neon-green/30">
                {t.tech.badge}
              </span>
              <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-bold mb-6">
                {t.tech.title} <span className="text-neon-green text-glow">{t.tech.titleHighlight}</span> {t.tech.titleSuffix}
              </h2>
              <p className="text-lg text-gray-300 max-w-xl">
                {t.tech.description}
              </p>
            </motion.div>

            <div className="space-y-8">
              {technologies.map((tech, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="glass-effect p-6 rounded-2xl hover:border-neon-green/50 transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-neon-green transition-colors">
                        {tech.title}
                      </h3>
                      <p className="text-gray-400">
                        {tech.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-neon-green text-glow-sm">{tech.value}</div>
                      <div className="text-xs text-gray-400">{tech.valueLabel}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              href="/technology"
              className="inline-flex items-center gap-2 text-neon-green hover:text-neon-light transition-colors font-medium"
            >
              <span>{t.tech.exploreDetails}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechShowcase;