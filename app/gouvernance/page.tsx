import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default async function GouvernancePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Gouvernance"
          title="Une gouvernance lisible pour l'Etat, les partenaires et les futurs operateurs"
          copy="Le site doit montrer une capacite de pilotage serieuse, sobre et compatible avec un projet institutionnel de grande ampleur."
        />

        <Section eyebrow="Cadre" title="Trois points a rendre immediatement lisibles">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Vision Etat</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">Corridor, attractivite, emplois et fluidite logistique.</p>
            </div>
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Cadre PPP</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">Lisibilite du role public, du capital prive et des operateurs.</p>
            </div>
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Pilotage data</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">Console trafic, simulation et couche decisionnelle partagable.</p>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
