import { Link } from 'react-router-dom';
import { CAFE_MOMENTS } from '../data/editorial';
import { ImageReveal } from '../components/ImageReveal';
import { RevealUp, StaggerReveal, StaggerCard } from '../components/ScrollReveal';
import { HairlineArrow } from '../assets/CoffeeAssets';

export function CafeMomentsSection() {
  return (
    <section
      id="cafe-moments"
      className="bg-paper text-espresso py-20 sm:py-28"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">CAFÉ MENU MOMENTS</p>
            <h2 className="font-sans font-semibold text-[clamp(30px,4vw,48px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Made in our cafés, every day.
            </h2>
          </div>
          <p className="text-sm text-stone max-w-sm leading-relaxed">
            Handcrafted espresso pours, chilled Vietnamese signatures, and
            all-butter laminated pastries served fresh across India.
          </p>
        </RevealUp>

        <div className="md:hidden mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone">
          <span>3 Café Signatures</span>
          <span>Swipe →</span>
        </div>

        <StaggerReveal
          stagger={0.1}
          className="mt-4 md:mt-10 flex md:grid md:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {CAFE_MOMENTS.map((moment, idx) => (
            <StaggerCard
              key={moment.id}
              className="w-[78vw] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col"
            >
              <Link
                to={`/product/${moment.productSlug}`}
                className="group block bg-white rounded-2xl p-3.5 border border-espresso/[0.06] hover:border-roast/25 hover:shadow-card transition-all duration-400"
              >
                <ImageReveal
                  src={moment.image}
                  alt={moment.title}
                  variant="wipe-up"
                  delay={idx * 0.1}
                  grade="warm"
                  cursorLabel="View"
                  className="aspect-[4/4] w-full rounded-xl"
                  imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />

                <div className="px-2 pt-5 pb-2 flex items-start justify-between gap-4">
                  <div>
                    <p className="label-editorial text-[10px] text-bean mb-1">
                      SIGNATURE {moment.number}
                    </p>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-espresso group-hover:text-roast transition-colors">
                      {moment.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone leading-relaxed">
                      {moment.caption}
                    </p>
                  </div>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-paper group-hover:bg-roast group-hover:text-white flex items-center justify-center text-espresso transition-colors mt-1">
                    <HairlineArrow className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </StaggerCard>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
