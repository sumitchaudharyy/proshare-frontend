import { HeroSection } from '../components/landing/HeroSection';
import { StatsBand } from '../components/landing/StatsBand';
import { FeaturedProperties } from '../components/landing/FeaturedProperties';
import { HowItWorks } from '../components/landing/HowItWorks';
import { FaqSection } from '../components/landing/FaqSection';
import { CtaBand } from '../components/landing/CtaBand';
import { faqs, heroFeatured, stats, steps } from '../components/landing/content';

export default function Home() {
  return (
    <div className="bg-background">
      <HeroSection featured={heroFeatured} />
      <StatsBand stats={stats} />
      <FeaturedProperties />
      <HowItWorks steps={steps} />
      <FaqSection items={faqs} />
      <CtaBand />
    </div>
  );
}
