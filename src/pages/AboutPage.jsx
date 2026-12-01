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
        {/* Hero Editorial Header */}
        <section id="story" className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 pb-20 hairline-b">
          <p className="label-editorial text-bean mb-5">{story.label}</p>
          <SplitLines
            as="h1"
            immediate
            className="font-serif font-light text-[clamp(42px,7vw,106px)] leading-[0.95] tracking-[-0.03em] max-w-5xl"
            lines={[
              'A Tale of',
              <>
                <span className="italic text-bean">Two</span> Traditions.
              </>,
            ]}
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="font-serif text-2xl sm:text-3xl font-light leading-snug text-espresso">
                {story.lead}
              </p>
              <div className="mt-6 space-y-5 text-base text-espresso/80 leading-relaxed">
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
                className="aspect-[16/10] w-full rounded-[4px]"
              />
            </div>
          </div>

          {/* 4 Real Stats */}
          <div className="mt-16 pt-10 hairline-t grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STORY_CONTENT.stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-4xl sm:text-5xl font-light">
                  {s.value}
                  <span className="text-ember">{s.suffix}</span>
                </p>
                <p className="text-xs sm:text-sm text-espresso/70 mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* History Timeline (Dark Section) */}
        <section
          id="history"
          className="bg-espresso text-crema film-grain py-20 sm:py-28 my-0"
        >
          <div className="relative z-10 max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <p className="label-editorial text-ember mb-4">{history.label}</p>
            <h2 className="font-serif font-light text-[clamp(34px,5vw,68px)] leading-[1.03] mb-14">
              {history.heading}
            </h2>

            <div className="divide-y divide-stone/25 hairline-t hairline-b">
              {history.milestones.map((m) => (
                <div
                  key={m.year}
                  className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <p className="md:col-span-3 font-serif text-4xl sm:text-5xl font-light text-ember">
                    {m.year}
                  </p>
                  <h3 className="md:col-span-4 font-serif text-2xl font-light text-crema">
                    {m.title}
                  </h3>
                  <p className="md:col-span-5 text-sm sm:text-base text-crema/75 leading-relaxed">
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section
          id="philosophy"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 hairline-b"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 hairline-b">
            <div className="lg:col-span-6">
              <p className="label-editorial text-bean mb-4">
                {philosophy.label}
              </p>
              <h2 className="font-serif font-light text-[clamp(34px,5vw,64px)] leading-[1.04]">
                Every Coffee Tells a <span className="italic">Story.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-lg text-espresso/80 font-light leading-relaxed">
                {philosophy.lead}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone/30 pt-6">
            {philosophy.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="py-8 md:py-6 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="font-serif italic text-3xl text-ember">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-2xl font-light mt-4">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-espresso/75 leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability */}
        <section
          id="sustainability"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 hairline-b"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <ImageReveal
                src={sustainability.image}
                alt="Green coffee cherries and responsible farm sourcing"
                variant="wipe-up"
                grade="warm"
                className="aspect-[4/3] w-full rounded-[4px]"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="label-editorial text-bean mb-4">
                {sustainability.label}
              </p>
              <h2 className="font-serif font-light text-[clamp(32px,4.5vw,56px)] leading-[1.06]">
                {sustainability.heading}
              </h2>
              <p className="mt-5 font-serif italic text-xl text-espresso/85">
                {sustainability.lead}
              </p>
              <div className="mt-6 space-y-4 text-base text-espresso/80 leading-relaxed">
                {sustainability.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <EditorialButton to="/shop" variant="ember">
                  Explore Single Estates
                </EditorialButton>
                <EditorialButton to="/cafes" variant="outline-dark">
                  Visit Our Cafés
                </EditorialButton>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs & Policies Summary (footer anchors) */}
        <section
          id="faq"
          className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          <div className="lg:col-span-5">
            <p className="label-editorial text-bean mb-3">FREQUENTLY ASKED</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Shipping, Grinding &amp; <span className="italic">Care.</span>
            </h2>
            <p className="text-xs text-stone mt-4">
              Operating across {GLOBAL_COUNTRIES.length} countries worldwide.
            </p>
          </div>

          <div
            id="policies"
            className="lg:col-span-7 divide-y divide-stone/30 hairline-t hairline-b"
          >
            <div className="py-5">
              <h3 className="font-serif text-xl font-light">
                When do orders qualify for free shipping?
              </h3>
              <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                All retail orders across India above ₹{BRAND.freeShippingThreshold}{' '}
                ship complimentary. Orders below ₹{BRAND.freeShippingThreshold}{' '}
                carry standard courier shipping.
              </p>
            </div>
            <div className="py-5">
              <h3 className="font-serif text-xl font-light">
                How fresh are Coffee Island 75g packs?
              </h3>
              <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                Every 75g pouch is roasted in small batches and sealed immediately
                to preserve peak aroma—ideal for tasting multiple origins without
                staling.
              </p>
            </div>
            <div className="py-5">
              <h3 className="font-serif text-xl font-light">
                Returns, Privacy &amp; Terms
              </h3>
              <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                Unopened merchandise and damaged transit items are eligible for
                replacement within 7 days of delivery. Contact care@coffeeisland.in
                with your order reference.
              </p>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
