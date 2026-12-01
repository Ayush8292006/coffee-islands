import { BRAND, STORY_CONTENT } from '../data/site';
import { RevealUp, ParallaxImage } from '../components/ScrollReveal';
import { EditorialButton } from '../components/EditorialButton';

export function StorySection() {
  return (
    <section
      id="story"
      className="bg-roast text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Scroll-Parallax Visual */}
          <RevealUp className="lg:col-span-6">
            <ParallaxImage
              src={BRAND.handsBeansUrl}
              alt="Coffee Island roaster hands holding freshly roasted specialty Arabica beans"
              offset={24}
              className="w-full aspect-[4/3] rounded-2xl border border-white/10"
              imgClassName="photo-grade"
            />
            <div className="mt-4 flex items-center justify-between text-xs text-white/60">
              <span className="label-editorial text-[10px] text-gold">
                {STORY_CONTENT.stickyCaption}
              </span>
              <span>Small-Batch Specialty Roastery</span>
            </div>
          </RevealUp>

          {/* Right Staggered Brand Story */}
          <div className="lg:col-span-6">
            <RevealUp delay={0.05}>
              <p className="label-editorial text-gold mb-4">
                OUR HERITAGE · SINCE 1999
              </p>
              <h2 className="font-sans font-semibold text-[clamp(32px,4.2vw,54px)] leading-[1.06] tracking-[-0.03em] text-white">
                A Tale of{' '}
                <span className="font-serif italic font-medium text-gold text-[1.12em]">
                  Two
                </span>{' '}
                Traditions.
              </h2>
            </RevealUp>

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-[1.7] text-white/80">
              {STORY_CONTENT.paragraphs.map((p, i) => (
                <RevealUp key={i} delay={0.12 + i * 0.08} y={24}>
                  <p>{p}</p>
                </RevealUp>
              ))}
            </div>

            <RevealUp
              delay={0.34}
              y={22}
              className="mt-9 pt-7 border-t border-white/15 flex flex-wrap items-center gap-4"
            >
              <EditorialButton to="/about" variant="white">
                Read Our Story
              </EditorialButton>
              <EditorialButton to="/cafes" variant="outline-light">
                Explore Indian Cafés
              </EditorialButton>
            </RevealUp>
          </div>
        </div>
      </div>
    </section>
  );
}
