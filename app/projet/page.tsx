import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { siteConfig } from "@/lib/site"

export default async function ProjetPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Projet"
          title="Le projet Ngoumou comme futur hub de coordination corridor, industrie et services"
          copy="Une vision sobre, institutionnelle et operationnelle pour poser la credibilite du port sec, sa gouvernance et ses phases de croissance."
        />

        <Section eyebrow="Fondamentaux" title="Les bases du projet">
          <div className="grid gap-6 md:grid-cols-3">
            {siteConfig.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="card-surface p-6">
                <div className="text-4xl font-semibold">{metric.value}</div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Phasage" title="Un projet qui peut se montrer clairement a l'Etat comme aux investisseurs">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Phase 1</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Mise a niveau du foncier, lecture corridor, simulation logistique et structuration du data room.
              </p>
            </div>
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Phase 2</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Mise en service multimodale, parcours operateurs, services documentaires et attractivite industrielle.
              </p>
            </div>
            <div className="card-surface p-6">
              <h3 className="text-xl font-semibold">Phase 3</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Interconnexion regionale, traffic live, jumeau numerique et gouvernance decisionnelle.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
