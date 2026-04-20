import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getPaygateStatus } from "@/lib/operations"

export const dynamic = "force-dynamic"

export default async function OperationsPage() {
  const paygate = await getPaygateStatus()

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Operations"
          title="Une lecture operationnelle du port sec, des paiements et du pilotage corridor"
          copy="Le flux financier peut deja s'appuyer sur Smith-Heffa Paygate pendant que Viize Trafic structure le flux physique."
        />

        <Section eyebrow="Paygate live" title="Etat actuel du flux financier">
          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="card-surface bg-black p-8 text-white">
              <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Smith-Heffa Paygate</div>
              <h2 className="mt-5 text-3xl font-semibold">{paygate.system}</h2>
              <p className="mt-3 text-sm leading-7 text-neutral-300">
                Mode {paygate.mode} • auth {paygate.auth}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="https://smith-heffa-paygate.vercel.app" className="btn-gold">
                  Ouvrir le portail financier
                </Link>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="card-surface p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">Modules</div>
                <div className="mt-4 grid gap-3">
                  {Object.entries(paygate.modules).map(([key, value]) => (
                    <div key={key} className="rounded-2xl border border-black/10 px-4 py-3 text-sm">
                      <span className="font-semibold">{key}</span> • {value}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-surface p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">Rails</div>
                <div className="mt-4 grid gap-3">
                  {Object.entries(paygate.rails).slice(0, 6).map(([key, value]) => (
                    <div key={key} className="rounded-2xl border border-black/10 px-4 py-3 text-sm">
                      <span className="font-semibold">{key}</span> • {value}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
