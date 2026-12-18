import { Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATS_GROOM, GROOM_PACKAGES, OTHER_SERVICES } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceSummary: string) => void;
}

type ServiceTab = 'basic-groom' | 'bath-package' | 'tidies' | 'other-cats';

export function ServicesSection({ onSelectServiceToBook }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>('basic-groom');
  const [selectedTierIdx, setSelectedTierIdx] = useState(1); // Default Small Breeds
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const currentPackage = useMemo(
    () => GROOM_PACKAGES.find((p) => p.id === activeTab) ?? GROOM_PACKAGES[0],
    [activeTab]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimatedTotal = useMemo(() => {
    if (activeTab === 'other-cats') {
      const addonSum = OTHER_SERVICES.filter((s) => selectedAddons.includes(s.id)).reduce(
        (sum, s) => sum + s.numericPrice,
        0
      );
      return addonSum;
    }
    const base = currentPackage.tiers[selectedTierIdx]?.price ?? 0;
    const addonSum = OTHER_SERVICES.filter((s) => selectedAddons.includes(s.id)).reduce(
      (sum, s) => sum + s.numericPrice,
      0
    );
    return base + addonSum;
  }, [activeTab, currentPackage, selectedTierIdx, selectedAddons]);

  const handleBookEstimate = () => {
    const addonNames = OTHER_SERVICES.filter((s) => selectedAddons.includes(s.id)).map(
      (s) => s.name
    );
    if (activeTab === 'other-cats') {
      const summary =
        addonNames.length > 0
          ? `À La Carte / Cat Grooming (${addonNames.join(', ')})`
          : 'Cat Grooming / À La Carte Services';
      onSelectServiceToBook(summary);
      return;
    }
    const tier = currentPackage.tiers[selectedTierIdx];
    const parts = [`${currentPackage.name} — ${tier.label} (${tier.weightRange})`];
    if (addonNames.length > 0) {
      parts.push(`Add-ons: ${addonNames.join(', ')}`);
    }
    onSelectServiceToBook(parts.join(' · '));
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8FAFA] border-b border-[#DCE7E9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          {/* Header & Segmented Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E8A93]">
                Grooming Services &amp; Pricing
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#11181C] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                Tailored Packages by Breed &amp; Coat
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Service categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF4F5] rounded-xl border border-[#DCE7E9]"
            >
              {GROOM_PACKAGES.map((pkg) => {
                const isSelected = activeTab === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(pkg.id as ServiceTab)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#11181C] shadow-xs'
                        : 'text-[#4A5B63] hover:text-[#11181C]'
                    }`}
                  >
                    {pkg.number}. {pkg.name}
                  </button>
                );
              })}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'other-cats'}
                onClick={() => setActiveTab('other-cats')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'other-cats'
                    ? 'bg-white text-[#11181C] shadow-xs'
                    : 'text-[#4A5B63] hover:text-[#11181C]'
                }`}
              >
                04. À La Carte &amp; Cats
              </button>
            </div>
          </div>

          {activeTab !== 'other-cats' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Full Package Details + Weight Tiers Table */}
              <div className="lg:col-span-7 bg-white rounded-xl border border-[#DCE7E9] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#DCE7E9]">
                  <div>
                    <p className="text-xs font-medium text-[#0E8A93] tabular-nums">
                      {currentPackage.number}. Service Package
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#11181C] mt-1">
                      {currentPackage.name}
                    </h3>
                  </div>
                  <p className="text-lg font-bold text-[#0E8A93] tabular-nums">
                    {currentPackage.startingPrice}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#3D4D54]">{currentPackage.summary}</p>

                {/* Included Steps */}
                <div>
                  <h4 className="text-xs font-semibold text-[#4A5B63] mb-3">
                    Included in {currentPackage.name}
                    {currentPackage.restriction ? ` · ${currentPackage.restriction}` : ''}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentPackage.includes.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-center gap-2 text-sm text-[#11181C]"
                      >
                        <Check className="w-4 h-4 text-[#0E8A93] shrink-0" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weight Tiers Interactive Selector List */}
                <div className="pt-4 border-t border-[#DCE7E9]">
                  <h4 className="text-xs font-semibold text-[#4A5B63] mb-3">
                    Select Breed Size Tier for Estimate
                  </h4>
                  <div className="divide-y divide-[#DCE7E9] border border-[#DCE7E9] rounded-lg overflow-hidden">
                    {currentPackage.tiers.map((tier, idx) => {
                      const isRowActive = selectedTierIdx === idx;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() => setSelectedTierIdx(idx)}
                          className={`w-full px-4 py-3 flex items-center justify-between gap-4 text-left text-sm transition-colors cursor-pointer ${
                            isRowActive
                              ? 'bg-[#0E8A93]/10 text-[#11181C] font-semibold'
                              : 'bg-white text-[#3D4D54] hover:bg-[#F8FAFA]'
                          }`}
                        >
                          <span>
                            {tier.label}{' '}
                            <span className="text-[#687A82] font-normal">
                              ({tier.weightRange})
                            </span>
                          </span>
                          <span className="tabular-nums font-semibold text-[#11181C]">
                            ${tier.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#687A82] mt-3">{currentPackage.note}</p>
                </div>
              </div>

              {/* Right: Quick Estimator + Add-Ons */}
              <div className="lg:col-span-5 bg-white rounded-xl border border-[#DCE7E9] p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#11181C]">
                    Optional Add-Ons &amp; Estimate
                  </h3>
                  <p className="text-sm text-[#4A5B63] mt-1">
                    Add individual treatments to your {currentPackage.name.toLowerCase()}.
                  </p>
                </div>

                <div className="divide-y divide-[#DCE7E9]">
                  {OTHER_SERVICES.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className="py-3 flex items-center justify-between gap-4 cursor-pointer text-sm"
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="w-4 h-4 accent-[#0E8A93] rounded cursor-pointer"
                          />
                          <span className="text-[#11181C] font-medium">{addon.name}</span>
                        </span>
                        <span className="text-[#4A5B63] tabular-nums">{addon.priceLabel}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="pt-5 border-t border-[#DCE7E9] space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#4A5B63]">Estimated Starting Rate</p>
                      <p className="text-sm font-medium text-[#11181C] mt-0.5">
                        {currentPackage.name} · {currentPackage.tiers[selectedTierIdx].label}
                      </p>
                    </div>
                    <p className="font-display text-3xl font-bold text-[#11181C] tabular-nums">
                      ${estimatedTotal}+
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookEstimate}
                    className="w-full px-5 py-3 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    Book This Grooming Package
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Tab 04: Other Services & Cats Groom */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-white rounded-xl border border-[#DCE7E9] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#0E8A93]">Walk-In &amp; Add-On Care</p>
                  <h3 className="font-display text-2xl font-bold text-[#11181C] mt-1">
                    Other Services
                  </h3>
                  <dl className="divide-y divide-[#DCE7E9] mt-5">
                    {OTHER_SERVICES.map((item) => (
                      <div
                        key={item.id}
                        className="py-3.5 flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#11181C] font-medium">{item.name}</dt>
                        <dd className="font-semibold text-[#11181C] tabular-nums">
                          {item.priceLabel}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectServiceToBook('À La Carte Grooming Services')}
                  className="w-full px-5 py-3 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors cursor-pointer"
                >
                  Schedule À La Carte Visit
                </button>
              </div>

              <div className="lg:col-span-6 bg-white rounded-xl border border-[#DCE7E9] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#0E8A93]">Feline Grooming</p>
                  <h3 className="font-display text-2xl font-bold text-[#11181C] mt-1">
                    Cats Groom
                  </h3>
                  <dl className="divide-y divide-[#DCE7E9] mt-5">
                    {CATS_GROOM.map((cat) => (
                      <div
                        key={cat.id}
                        className="py-4 flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#11181C] font-medium">{cat.name}</dt>
                        <dd className="font-semibold text-[#11181C] tabular-nums">
                          {cat.priceLabel}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-xs text-[#687A82] mt-4">
                    *The price will go up based on temperament and coat condition.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectServiceToBook('Cats Grooming Appointment')}
                  className="w-full px-5 py-3 text-sm font-semibold text-[#11181C] bg-[#EEF4F5] hover:bg-[#DCE7E9] rounded-lg transition-colors cursor-pointer"
                >
                  Book Cat Grooming
                </button>
              </div>
            </div>
          )}
        </RevealSection>
      </div>
    </section>
  );
}
