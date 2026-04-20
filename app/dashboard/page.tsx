import Link from "next/link"
import { redirect } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TrafficPreview } from "@/components/traffic-preview"
import { getSessionUser } from "@/lib/auth"
import { siteConfig } from "@/lib/site"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const user = await getSessionUser()
  if (!user) {
    redirect("/auth/login")
  }

  return (
    <>
      <SiteHeader />
      <main className="container-shell py-12">
        <div className="rounded-[2rem] bg-black px-8 py-10 text-white">
          <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Dashboard securise</div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Bienvenue, {user.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-300">
            Cet espace regroupe les modules institutionnels, le simulateur IA et la future lecture
            live du corridor pour le trafic et les conteneurs.
          </p>
        </div>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {siteConfig.metrics.slice(0, 4).map((metric) => (
            <div key={metric.label} className="card-surface p-6">
              <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">{metric.label}</div>
              <div className="mt-3 text-4xl font-semibold text-black">{metric.value}</div>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <Link href="/projet" className="card-surface p-6">
            <div className="gold-chip">Projet</div>
            <h2 className="mt-5 text-2xl font-semibold">Narration institutionnelle</h2>
          </Link>
          <Link href="/investisseurs" className="card-surface p-6">
            <div className="gold-chip">Investisseurs</div>
            <h2 className="mt-5 text-2xl font-semibold">Dossier et acces partenaires</h2>
          </Link>
          <Link href="/viize-trafic" className="card-surface p-6">
            <div className="gold-chip">Viize Trafic</div>
            <h2 className="mt-5 text-2xl font-semibold">Console trafic et conteneurs</h2>
          </Link>
        </section>

        <section className="mt-8">
          <TrafficPreview />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
