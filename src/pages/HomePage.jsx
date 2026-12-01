import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../sections/HeroSection';
import { CoffeeCollectionSection } from '../sections/CoffeeCollectionSection';
import { CafeMomentsSection } from '../sections/CafeMomentsSection';
import { StorySection } from '../sections/StorySection';
import { OriginsSection } from '../sections/OriginsSection';
import { CategoriesSection } from '../sections/CategoriesSection';
import { FestiveHampersSection } from '../sections/FestiveHampersSection';
import { CafesSection } from '../sections/CafesSection';
import { AppLoyaltySection } from '../sections/AppLoyaltySection';
import { MerchStripSection } from '../sections/MerchStripSection';
import { GlobalPresenceSection } from '../sections/GlobalPresenceSection';

export function HomePage() {
  return (
    <PageTransition>
      <main className="overflow-x-clip">
        <HeroSection />
        <CoffeeCollectionSection />
        <CafeMomentsSection />
        <StorySection />
        <OriginsSection />
        <CategoriesSection />
        <FestiveHampersSection />
        <CafesSection />
        <AppLoyaltySection />
        <MerchStripSection />
        <GlobalPresenceSection />
      </main>
    </PageTransition>
  );
}
