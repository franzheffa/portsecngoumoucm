import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const updates = [
  {
    title: "Ouverture du portail institutionnel du projet",
    copy: "Mise en ligne du site officiel, du dashboard securise et du socle Viize Trafic."
  },
  {
    title: "Base persistante active pour les comptes et sessions",
    copy: "Le portail dispose maintenant d'une authentification et d'une base de donnees dediees."
  },
  {
    title: "Preparation du futur live corridor",
    copy: "Le module traffic consolide deja les vues pilote, l'historique et l'activite recente."
  }
]

export default async function ActualitesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Actualites"
          title="Des actualites courtes, utiles et institutionnelles"
          copy="Le site garde une communication legere: peu de bruit, seulement les elements qui aident la credibilite du projet."
        />

        <Section eyebrow="Dernieres evolutions" title="Un format simple et propre">
          <div className="grid gap-6 md:grid-cols-3">
            {updates.map((item) => (
              <article key={item.title} className="card-surface p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
