import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';

const Testimonials = () => {
  const { language } = useLanguage();
  const t = translations[language];
  
  const testimonials = t.testimonials.items.map((item, index) => ({
    ...item,
    avatar: index === 0 ? "https://picsum.photos/id/64/200/200" : index === 1 ? "https://picsum.photos/id/91/200/200" : "https://picsum.photos/id/26/200/200",
    background: "bg-gradient-to-br from-neon-dark/50 to-dark-800"
  }));

  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const testimonialVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(57,255,20,0.03)_0%,transparent_60%)]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-4 border border-neon-green/30">
            {t.testimonials.badge}
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-bold mb-6">
            {t.testimonials.title} <span className="text-neon-green text-glow">{t.testimonials.titleHighlight}</span> {t.testimonials.titleSuffix}
          </h2>
          <p className="text-lg text-gray-300">
            {t.testimonials.description}
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={testimonialVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className={`glass-effect rounded-2xl p-8 relative overflow-hidden group hover:border-neon-green/40 transition-all`}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-neon-green/5 rounded-full filter blur-[60px] group-hover:bg-neon-green/10 transition-colors"></div>
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-neon-green/30">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
                
                <div className="flex text-neon-green">
                  {[1, 2, 3, 4, 5].map(id => (
                    <svg key={id} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;