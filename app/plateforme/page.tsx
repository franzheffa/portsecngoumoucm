import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { siteConfig } from "@/lib/site"

export default async function PlateformePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Plateforme"
          title="Une architecture sobre pour les flux, la visibilite et la simulation"
          copy="Le site pose une colonne vertebrale claire: operations corridor, lecture temps reel, attractivite industrielle et intelligence documentaire."
        />

        <Section eyebrow="Modules" title="Quatre modules lisibles">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.pillars.map((item) => (
              <article key={item.title} className="card-surface p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="Cible" title="Une plateforme qui doit rester legere a lire et forte a comprendre">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Pour les autorites</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Gouvernance, corridor, emplois, projection territoriale et credibilite institutionnelle.
              </p>
            </div>
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Pour les investisseurs</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Lisibilite du projet, phasage, potentiel trafic, simulation IA et evidence operationnelle.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
