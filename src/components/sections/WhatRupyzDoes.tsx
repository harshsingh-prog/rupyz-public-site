import {
  BoltIcon,
  ChartIcon,
  CurrencyIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  SparklesIcon,
  TruckIcon,
  UsersIcon
} from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui";
import { platformBlocks } from "@/lib/homepage-data";

const blockIcons = [BoltIcon, TruckIcon, MapPinIcon, ShieldIcon];
const featureIcons = [
  PhoneIcon,
  SparklesIcon,
  ChartIcon,
  UsersIcon,
  TruckIcon,
  ChartIcon,
  CurrencyIcon,
  BoltIcon,
  MapPinIcon,
  ChartIcon,
  UsersIcon,
  ShieldIcon,
  CurrencyIcon,
  TruckIcon,
  ShieldIcon
];

export function WhatRupyzDoes() {
  return (
    <section
      id="platform"
      className="section-tint py-16 lg:py-24"
      aria-labelledby="platform-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Platform"
          title="What Rupyz Does"
          description="One GrowthOS for sales, distribution, expansion, and control — built for how FMCG actually works in India."
          titleId="platform-title"
          className="mb-14"
        />

        <div className="space-y-16">
          {platformBlocks.map((block, blockIndex) => {
            const BlockIcon = blockIcons[blockIndex] ?? BoltIcon;

            return (
              <div key={block.id} id={block.id}>
                <div className="mb-8 flex items-start gap-4">
                  <div className="inline-flex rounded-xl bg-brand-700 p-3 text-white">
                    <BlockIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                      {block.title}
                    </h3>
                    <p className="mt-1 text-lg text-body">{block.subtitle}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {block.features.map((feature, featureIndex) => {
                    const globalIndex =
                      platformBlocks
                        .slice(0, blockIndex)
                        .reduce((sum, b) => sum + b.features.length, 0) +
                      featureIndex;
                    const FeatureIcon =
                      featureIcons[globalIndex] ?? SparklesIcon;

                    return (
                      <article
                        key={feature.title}
                        className="card-rupyz rounded-2xl p-6"
                      >
                        <div className="mb-3 inline-flex rounded-lg bg-brand-50 p-2 text-brand-700">
                          <FeatureIcon className="h-5 w-5" />
                        </div>
                        <h4 className="text-base font-semibold text-ink">
                          {feature.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-body">
                          {feature.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
