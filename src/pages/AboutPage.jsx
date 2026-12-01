import { PageTransition } from '../components/PageTransition';
import { SplitLines } from '../components/SplitText';
import { ImageReveal } from '../components/ImageReveal';
import { EditorialButton } from '../components/EditorialButton';
import { ABOUT_SECTIONS } from '../data/editorial';
import { STORY_CONTENT, GLOBAL_COUNTRIES, BRAND } from '../data/site';

export function AboutPage() {
  const { story, history, philosophy, sustainability } = ABOUT_SECTIONS;

  return (
    <PageTransition>
      <main className="bg-crema text-espresso pt-32 sm:pt-36 pb-24">
        <section
          id="story"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 pb-20 border-b border-espresso/[0.08]"
        >
          <p className="label-editorial text-bean mb-4">{story.label}</p>
          <h1 className="font-sans font-semibold text-[clamp(38px,6vw,84px)] leading-[0.98] tracking-[-0.035em] max-w-4xl text-espresso">
            A Tale of{' '}
            <span className="font-serif italic font-medium text-roast text-[1.1em]">
              Two
            </span>{' '}
            Traditions.
          </h1>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-snug text-espresso">
                {story.lead}
              </p>
              <div className="mt-6 space-y-5 text-base text-stone leading-relaxed">
                {story.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ImageReveal
                src={story.image}
                alt="Roaster hands selecting roasted Arabica coffee beans"
                variant="inset"
                grade="warm"
                className="aspect-[16/10] w-full rounded-2xl"
              />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STORY_CONTENT.stats.map((s) => (
              <div
                key={s.label}
                className="p-6 bg-paper rounded-2xl border border-black/[0.06]"
              >
                <p className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em]">
                  {s.value}
                  <span className="text-ember">{s.suffix}</span>
                </p>
                <p className="text-xs sm:text-sm text-stone mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="history"
          className="bg-roast text-white py-20 sm:py-28"
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <p className="label-editorial text-gold mb-4">{history.label}</p>
            <h2 className="font-sans font-semibold text-[clamp(34px,4.8vw,64px)] leading-[1.03] tracking-[-0.035em] mb-14">
              {history.heading}
            </h2>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {history.milestones.map((m) => (
                <div
                  key={m.year}
                  className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <p className="md:col-span-3 text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-gold">
                    {m.year}
                  </p>
                  <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                    {m.title}
                  </h3>
                  <p className="md:col-span-5 text-sm sm:text-base text-white/65 leading-relaxed">
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="philosophy"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-black/[0.08]">
            <div className="lg:col-span-6">
              <p className="label-editorial text-ember mb-4">
                {philosophy.label}
              </p>
              <h2 className="font-sans font-semibold text-[clamp(34px,4.8vw,60px)] leading-[1.04] tracking-[-0.035em]">
                Every Coffee Tells a{' '}
                <span className="font-serif italic font-normal text-ember text-[1.12em]">
                  Story.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-lg text-stone leading-relaxed">
                {philosophy.lead}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
            {philosophy.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-7 bg-paper rounded-2xl border border-black/[0.06]"
              >
                <p className="font-serif italic text-3xl text-ember">
                  {pillar.number}
                </p>
                <h3 className="text-xl font-semibold tracking-[-0.02em] mt-4">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-stone leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="sustainability"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <ImageReveal
                src={sustainability.image}
                alt="Green coffee cherries and responsible farm sourcing"
                variant="wipe-up"
                grade="warm"
                className="aspect-[4/3] w-full rounded-2xl"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="label-editorial text-ember mb-4">
                {sustainability.label}
              </p>
              <h2 className="font-sans font-semibold text-[clamp(32px,4.2vw,52px)] leading-[1.06] tracking-[-0.03em]">
                {sustainability.heading}
              </h2>
              <p className="mt-4 font-serif italic text-2xl text-espresso/85">
                {sustainability.lead}
              </p>
              <div className="mt-5 space-y-4 text-base text-stone leading-relaxed">
                {sustainability.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <EditorialButton to="/shop" variant="espresso">
                  Explore Single Estates
                </EditorialButton>
                <EditorialButton to="/cafes" variant="outline-dark">
                  Visit Our Cafés
                </EditorialButton>
              </div>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          <div className="lg:col-span-5">
            <p className="label-editorial text-ember mb-3">FREQUENTLY ASKED</p>
            <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.03em]">
              Shipping, Grinding &amp;{' '}
              <span className="font-serif italic font-normal text-ember text-[1.12em]">
                Care.
              </span>
            </h2>
            <p className="text-xs text-stone mt-4">
              Operating across {GLOBAL_COUNTRIES.length} countries worldwide.
            </p>
          </div>

          <div
            id="policies"
            className="lg:col-span-7 divide-y divide-black/[0.08] border-y border-black/[0.08]"
          >
            <div className="py-5">
              <h3 className="text-lg font-semibold">
                When do orders qualify for free shipping?
              </h3>
              <p className="text-sm text-stone mt-2 leading-relaxed">
                All retail orders across India above ₹
                {BRAND.freeShippingThreshold} ship complimentary.
              </p>
            </div>
            <div className="py-5">
              <h3 className="text-lg font-semibold">
                How fresh are Coffee Island 75g packs?
              </h3>
              <p className="text-sm text-stone mt-2 leading-relaxed">
                Every 75g pouch is roasted in small batches and aroma-sealed
                immediately so you can explore multiple origins at peak flavor.
              </p>
            </div>
            <div className="py-5">
              <h3 className="text-lg font-semibold">
                Returns, Privacy &amp; Terms
              </h3>
              <p className="text-sm text-stone mt-2 leading-relaxed">
                Unopened merchandise and damaged transit items are eligible for
                replacement within 7 days of delivery. Reach us at
                care@coffeeisland.in.
              </p>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
