import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default async function ImpactsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Impacts"
          title="Un projet qui relie croissance, emplois et intelligence territoriale"
          copy="Le futur port sec doit se lire comme une infrastructure utile au commerce, au territoire et a la capacite d'anticipation du corridor."
        />

        <Section eyebrow="Impacts" title="Trois lectures simples">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-6">
              <div className="text-4xl font-semibold text-[#A67C1A]">5 000+</div>
              <p className="mt-3 text-sm leading-7 text-neutral-600">emplois directs vises.</p>
            </div>
            <div className="card-surface p-6">
              <div className="text-4xl font-semibold text-[#A67C1A]">15 000+</div>
              <p className="mt-3 text-sm leading-7 text-neutral-600">emplois indirects attendus.</p>
            </div>
            <div className="card-surface p-6">
              <div className="text-4xl font-semibold text-[#A67C1A]">CEMAC</div>
              <p className="mt-3 text-sm leading-7 text-neutral-600">portee regionale et attractivite corridor.</p>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
