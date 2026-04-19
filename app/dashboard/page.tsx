import { redirect } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SimulatorPanel } from "@/components/simulator-panel"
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
      <main className="container-shell py-14">
        <div className="rounded-[2rem] bg-black px-8 py-10 text-white">
          <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Dashboard securise</div>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight">
            Bienvenue, {user.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-300">
            Cet espace sert de cockpit institutionnel pour la communication projet, les syntheses investisseur
            et la preparation du simulateur portuaire de nouvelle generation.
          </p>
        </div>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label} className="card-surface p-6">
              <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">{metric.label}</div>
              <div className="mt-3 text-4xl font-semibold text-black">{metric.value}</div>
            </div>
          ))}
        </section>

        <section className="mt-10">
          <SimulatorPanel />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
