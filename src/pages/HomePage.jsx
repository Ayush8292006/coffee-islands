import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../sections/HeroSection';
import { MarqueeSection } from '../sections/MarqueeSection';
import { StorySection } from '../sections/StorySection';
import { CoffeeCollectionSection } from '../sections/CoffeeCollectionSection';
import { OriginsSection } from '../sections/OriginsSection';
import { CategoriesSection } from '../sections/CategoriesSection';
import { FestiveHampersSection } from '../sections/FestiveHampersSection';
import { CafeMomentsSection } from '../sections/CafeMomentsSection';
import { CafesSection } from '../sections/CafesSection';
import { AppLoyaltySection } from '../sections/AppLoyaltySection';
import { GlobalPresenceSection } from '../sections/GlobalPresenceSection';
import { MerchStripSection } from '../sections/MerchStripSection';

export function HomePage() {
  return (
    <PageTransition>
      <main>
        <HeroSection />
        <MarqueeSection />
        <StorySection />
        <CoffeeCollectionSection />
        <OriginsSection />
        <CategoriesSection />
        <FestiveHampersSection />
        <CafeMomentsSection />
        <CafesSection />
        <AppLoyaltySection />
        <GlobalPresenceSection />
        <MerchStripSection />
      </main>
    </PageTransition>
  );
}
