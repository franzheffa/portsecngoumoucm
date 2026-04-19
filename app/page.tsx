import Image from "next/image"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SimulatorPanel } from "@/components/simulator-panel"
import { siteConfig } from "@/lib/site"

export default async function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b">
          <div className="container-shell grid min-h-[88vh] items-center gap-14 py-20 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="gold-chip">Hub logistique • Cameroun • CEMAC</div>

              <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-tight tracking-tight text-black md:text-7xl">
                Le portail officiel du{" "}
                <span className="text-[#A67C1A]">Port Sec de Ngoumou</span>
              </h1>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-700 md:text-xl">
                Une plateforme multimodale de nouvelle generation concue pour accelerer les echanges,
                renforcer la competitivite du Cameroun et connecter durablement les corridors regionaux.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#investisseurs" className="btn-gold">
                  Dossier investisseurs
                </a>
                <a href="#vision" className="btn-primary">
                  Decouvrir le projet
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {siteConfig.metrics.map((metric) => (
                  <div key={metric.label} className="card-surface p-5">
                    <div className="text-2xl font-semibold text-black">{metric.value}</div>
                    <div className="mt-2 text-sm leading-6 text-neutral-600">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface overflow-hidden">
              <div className="bg-black px-8 py-8 text-white">
                <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">
                  Positionnement enterprise
                </div>
                <h2 className="mt-5 text-3xl font-semibold leading-tight">
                  Une narration institutionnelle tres haut niveau pour investisseurs et autorites.
                </h2>
              </div>

              <div className="space-y-5 p-8">
                {siteConfig.pillars.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-black/10 p-5">
                    <h3 className="text-lg font-semibold text-black">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600">{item.copy}</p>
                  </div>
                ))}

                <div className="grid gap-4 rounded-3xl bg-neutral-50 p-5 md:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4">
                    <Image src="/partners/google-maps.svg" alt="Google Maps Platform" width={420} height={84} className="h-auto w-full" />
                  </div>
                  <div className="rounded-2xl bg-white p-4">
                    <Image src="/partners/google-security-operations.svg" alt="Google Security Operations" width={420} height={200} className="h-auto w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section
          id="vision"
          eyebrow="Vision"
          title="Une infrastructure structurante pour la competitivite du Cameroun"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <p className="section-copy">
              La ZEMN est pensee comme une plateforme multimodale de 4e et 5e generation, orientee
              fluidite logistique, services integres, transformation economique et interconnexion avec
              les corridors regionaux.
            </p>
            <p className="section-copy">
              Le site doit parler a la fois aux autorites, investisseurs, operateurs logistiques,
              partenaires industriels et communautes territoriales avec une esthetique sobre, aerienne et credible.
            </p>
          </div>
        </Section>

        <Section
          id="plateforme"
          eyebrow="Plateforme"
          title="Une architecture operationnelle concue pour les flux, les donnees et la croissance"
        >
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.pillars.map((item) => (
              <article key={item.title} className="card-surface p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="simulateur"
          eyebrow="Simulation & IA"
          title="Un simulateur portuaire intelligent pour tester les scenarios avant construction"
        >
          <SimulatorPanel />
        </Section>

        <Section
          id="impacts"
          eyebrow="Impacts"
          title="Un projet a fort impact territorial, industriel et social"
        >
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card-surface p-6">
              <div className="text-3xl font-semibold text-[#A67C1A]">5 000+</div>
              <p className="mt-2 text-sm leading-7 text-neutral-600">
                emplois directs vises sur les premieres annees d'exploitation.
              </p>
            </div>
            <div className="card-surface p-6">
              <div className="text-3xl font-semibold text-[#A67C1A]">15 000+</div>
              <p className="mt-2 text-sm leading-7 text-neutral-600">
                emplois indirects attendus via la logistique, les services et la transformation.
              </p>
            </div>
            <div className="card-surface p-6">
              <div className="text-3xl font-semibold text-[#A67C1A]">CEMAC</div>
              <p className="mt-2 text-sm leading-7 text-neutral-600">
                un positionnement regional pour servir les flux du Cameroun et des pays de l'hinterland.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="investisseurs"
          eyebrow="Investisseurs"
          title="Une narration claire pour partenaires, bailleurs et operateurs"
        >
          <div className="card-surface p-8 md:p-10">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold">Ce que doit prouver le site</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-neutral-700">
                  <li>Position geostrategique et desserte corridor</li>
                  <li>Lisibilite du modele PPP et PPPS</li>
                  <li>Credibilite technologique et operationnelle</li>
                  <li>Maitrise ESG, gouvernance et phasage</li>
                  <li>Capacite a accueillir partenaires publics et prives</li>
                </ul>
              </div>

              <div className="flex flex-col justify-center gap-4">
                <a href="mailto:invest@portsecngoumou.cm" className="btn-gold">
                  Recevoir le teaser investisseur
                </a>
                <a href="/auth/register" className="btn-primary">
                  Ouvrir un espace partenaire securise
                </a>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
