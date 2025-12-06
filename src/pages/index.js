import Head from 'next/head';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/contexts/translation';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import ProductSection from '@/components/ProductSection';
import TechShowcase from '@/components/TechShowcase';
import Testimonials from '@/components/Testimonials';
import CtaSection from '@/components/CtaSection';

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const title = language === 'zh' 
    ? 'Moxin Echo - 本地 AI 语音生态系统' 
    : 'Moxin Echo - Local AI Voice Ecosystem';
  const description = t.hero.description;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main>
        <Hero />
        <FeatureSection />
        <ProductSection />
        <TechShowcase />
        <Testimonials />
        <CtaSection />
      </main>
    </>
  );
}