import Image from "next/image"
import Link from "next/link"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SimulatorPanel } from "@/components/simulator-panel"
import { TrafficPreview } from "@/components/traffic-preview"
import { siteConfig } from "@/lib/site"

export default async function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b">
          <div className="container-shell grid min-h-[84vh] items-center gap-14 py-16 md:py-20 xl:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="gold-chip">Hub logistique • Cameroun • CEMAC</div>

              <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight text-black md:text-7xl">
                Le portail officiel du{" "}
                <span className="text-[#A67C1A]">Port Sec de Ngoumou</span>
              </h1>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-700 md:text-xl">
                Une plateforme multimodale de nouvelle generation pour accelerer les echanges,
                piloter le corridor et ouvrir le projet aux investisseurs, autorites et operateurs.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/investisseurs" className="btn-gold">
                  Dossier investisseurs
                </Link>
                <Link href="/projet" className="btn-primary">
                  Decouvrir le projet
                </Link>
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
                <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl">
                  Un portail institutionnel sobre, intelligent et pret pour la phase operationnelle.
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
                    <Image src="/partners/google-security-operations.svg" alt="Google Security Operations" width={420} height={160} className="h-auto w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section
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
              Le portail parle a la fois aux autorites, investisseurs, operateurs logistiques,
              partenaires industriels et equipes de pilotage terrain.
            </p>
          </div>
        </Section>

        <Section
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
          eyebrow="Viize Trafic"
          title="Une lecture live du corridor pour le futur pilotage du trafic, des conteneurs et des flux lourds"
        >
          <TrafficPreview />
        </Section>

        <Section
          eyebrow="Simulation & IA"
          title="Un simulateur portuaire intelligent pour tester les scenarios avant construction"
        >
          <SimulatorPanel />
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
