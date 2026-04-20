import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default async function InvestisseursPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Investisseurs"
          title="Un site concu pour ouvrir le dialogue avec partenaires, bailleurs et operateurs"
          copy="Moins de texte inutile, plus de preuves visuelles, de structure et de lisibilite pour les decisions."
        />

        <Section eyebrow="Priorites" title="Ce que le portail doit montrer">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Position geostrategique",
              "Phasage credibilise",
              "Simulation et IA",
              "Pipeline de trafic"
            ].map((item) => (
              <div key={item} className="card-surface p-6">
                <h3 className="text-lg font-semibold">{item}</h3>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Acces securise" title="Un espace partenaire deja pret pour l'ouverture du data room">
          <div className="card-surface grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-2xl font-semibold">Ouvrir un compte institutionnel</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600">
                Le flux d'authentification donne acces au dashboard, au simulateur et aux futurs espaces prives.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/auth/register" className="btn-gold">
                Creer un compte
              </Link>
              <Link href="/auth/login" className="btn-primary">
                Se connecter
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
