import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const CtaSection = () => {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full filter blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-green/5 rounded-full filter blur-[120px]"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDMwdjEyaC00di0xMmg0em0tMTIgMGgtNHYxMmgyVjMwem0xMi0xMmgtNHYxMmgyVjE4em0tNi02aC00djEyaDJWNmgyem0xMiAwSDE4djEyaDJWMEgyNHptLTYuNSAxMmgtMnYyaDJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="glass-effect rounded-3xl overflow-hidden border border-neon-green/20">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Image */}
            <div className="relative h-64 lg:h-auto">
              <Image
                src="/products/end.png"
                alt="Moxin Echo Product Family"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/70 to-transparent lg:bg-none"></div>
            </div>
            
            {/* Right: CTA content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-display font-bold">
                  {t.cta.title} <span className="text-neon-green text-glow">{t.cta.titleHighlight}</span> {t.cta.titleSuffix}
                </h2>
                
                <p className="text-lg text-gray-300 max-w-md">
                  {t.cta.description}
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <button className="px-8 py-3 bg-neon-green text-dark-900 font-bold rounded-full hover:shadow-neon transition-all animate-glow flex items-center gap-2">
                    <span>{t.cta.preOrder}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                  
                  <button className="px-8 py-3 glass-effect-dark border border-white/20 rounded-full hover:border-neon-green/50 transition-all flex items-center gap-2">
                    <span>{t.cta.scheduleDemo}</span>
                  </button>
                </div>
                
                <div className="flex items-center gap-4 pt-4 text-sm text-gray-400">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map(id => (
                      <div key={id} className="w-8 h-8 rounded-full border-2 border-dark-900 overflow-hidden">
                        <Image
                          src={`https://picsum.photos/200/200?random=${id+10}`}
                          alt="User avatar"
                          width={32}
                          height={32}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <span className="text-neon-green font-medium">10,000+</span> {t.cta.usersJoined}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;