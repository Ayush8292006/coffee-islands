import { Link } from 'react-router-dom';
import { CAFE_MOMENTS } from '../data/editorial';
import { SplitLines } from '../components/SplitText';
import { ImageReveal } from '../components/ImageReveal';
import { HairlineArrow } from '../assets/CoffeeAssets';

export function CafeMomentsSection() {
  return (
    <section
      id="cafe-moments"
      className="bg-paper text-espresso py-20 sm:py-28 lg:py-36 hairline-b"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 sm:pb-14 hairline-b">
          <div className="lg:col-span-8">
            <p className="label-editorial text-bean mb-4">
              CAFÉ MENU MOMENTS
            </p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(34px,5vw,66px)] leading-[1.03] tracking-[-0.02em]"
              lines={[
                'Made in our cafés,',
                <span key="day" className="italic text-bean">
                  every day.
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-espresso/70 leading-relaxed max-w-sm lg:ml-auto">
              Pulled fresh on Italian espresso bars and paired with laminated
              viennoiserie across our Indian cafés.
            </p>
          </div>
        </div>

        {/* 3-Column Split with Staggered Mask Wipes & Asymmetric Vertical Rhythm */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {CAFE_MOMENTS.map((moment, idx) => (
            <article
              key={moment.id}
              className={`flex flex-col ${idx === 1 ? 'md:mt-10' : ''}`}
            >
              <Link
                to={`/product/${moment.productSlug}`}
                className="group block"
              >
                <ImageReveal
                  src={moment.image}
                  alt={moment.title}
                  variant="wipe-up"
                  delay={idx * 0.14}
                  grade="warm"
                  cursorLabel="Taste"
                  className="aspect-[4/5] w-full rounded-[4px]"
                  imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />

                <div className="mt-5 pt-4 hairline-t flex items-start justify-between gap-4">
                  <div>
                    <p className="label-editorial text-[10px] text-stone mb-1.5">
                      MOMENT {moment.number}
                    </p>
                    <h3 className="font-serif text-2xl font-light text-espresso group-hover:text-ember transition-colors">
                      {moment.title}
                    </h3>
                    <p className="mt-2 text-sm text-espresso/70 leading-relaxed">
                      {moment.caption}
                    </p>
                  </div>
                  <HairlineArrow className="w-4 h-4 shrink-0 mt-1 text-stone group-hover:text-ember group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
