import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { siteConfig } from "@/lib/site"

export default async function ViizeTraficPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Viize Trafic"
          title="Le futur poste de lecture live pour le trafic lourd, les conteneurs et la classification corridor"
          copy="Cette page pose la V2 du portail: vision terrain, comptage intelligent, classification et indicateurs temps reel issus du savoir-faire Viize."
        />

        <Section eyebrow="Metrics live" title="Une interface simple a lire, forte a comprendre">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.trafficMetrics.map((metric) => (
              <div key={metric.label} className="card-surface p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">{metric.label}</div>
                <div className="mt-3 text-4xl font-semibold">{metric.value}</div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{metric.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Flux terrain" title="Trois vues pilote pour montrer la valeur du trafic live">
          <div className="grid gap-6 xl:grid-cols-3">
            {siteConfig.trafficStreams.map((stream) => (
              <article key={stream.id} className="card-surface overflow-hidden">
                <div className="relative aspect-[4/3] bg-neutral-100">
                  <Image src={stream.image} alt={stream.title} fill className="object-cover" />
                  <div className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs text-white">
                    {stream.status}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold">{stream.title}</h3>
                      <p className="text-sm text-neutral-600">{stream.zone}</p>
                    </div>
                    <div className="rounded-full bg-[#C89B3C]/15 px-3 py-1 text-xs font-medium text-[#A67C1A]">
                      live edge
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {stream.counts.map((count) => (
                      <div key={count.label} className="rounded-2xl border border-black/10 p-3 text-center">
                        <div className="text-xl font-semibold">{count.value}</div>
                        <div className="text-xs uppercase tracking-[0.16em] text-neutral-500">{count.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="Preuve terrain" title="Les tests pilotes posent deja la promesse de la future console trafic">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src="/traffic/ministry-letter-1.png" alt="Autorisation ministerielle" fill className="object-contain bg-neutral-50 p-4" />
              </div>
            </div>
            <div className="card-surface overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src="/traffic/ministry-letter-2.png" alt="Correspondance officielle" fill className="object-contain bg-neutral-50 p-4" />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
