import { ArrowRight } from 'lucide-react';
import { HOME_PILLARS } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

export function PillarsSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFA] border-b border-[#DCE7E9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E8A93]">
                Shampooch Studio Overview
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11181C] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                Thoughtful Care, Breed Expertise, Happy Pets
              </h2>
            </div>
            <p className="text-sm text-[#4A5B63] max-w-md">
              Explore our Chula Vista studio, complete service packages, and real client transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary Asymmetric Lead Card */}
            <a
              href={HOME_PILLARS[0].href}
              className="lg:col-span-6 group relative rounded-xl overflow-hidden bg-white border border-[#DCE7E9] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F5]">
                <img
                  src={HOME_PILLARS[0].image}
                  alt={HOME_PILLARS[0].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#0E8A93] tabular-nums">
                    {HOME_PILLARS[0].number}. Studio
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#11181C] mt-1">
                    {HOME_PILLARS[0].title}
                  </h3>
                  <p className="text-sm text-[#4A5B63] mt-1">{HOME_PILLARS[0].description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E8A93] group-hover:translate-x-1 transition-transform whitespace-nowrap shrink-0">
                  {HOME_PILLARS[0].cta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </a>

            {/* Two Stacked/Paired Secondary Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {HOME_PILLARS.slice(1).map((pillar) => (
                <a
                  key={pillar.id}
                  href={pillar.href}
                  className="group rounded-xl overflow-hidden bg-white border border-[#DCE7E9] grid grid-cols-1 sm:grid-cols-12 items-stretch transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                >
                  <div className="sm:col-span-5 relative min-h-[180px] overflow-hidden bg-[#EEF4F5]">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#0E8A93] tabular-nums">
                        {pillar.number}. Explore
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#11181C] mt-1">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#4A5B63] mt-1.5">{pillar.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E8A93] group-hover:translate-x-1 transition-transform whitespace-nowrap shrink-0">
                      {pillar.cta}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
