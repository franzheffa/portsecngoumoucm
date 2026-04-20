import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TrafficConsole } from "@/components/traffic-console"
import { getTrafficDashboardData } from "@/lib/traffic"

export const dynamic = "force-dynamic"

export default async function ViizeTraficPage() {
  const traffic = await getTrafficDashboardData()

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Viize Trafic"
          title="Le futur poste de lecture live pour le trafic lourd, les conteneurs et la classification corridor"
          copy="Cette page pose la V2 du portail: vision terrain, comptage intelligent, classification et indicateurs temps reel issus du savoir-faire Viize."
        />

        <Section eyebrow="Console live" title="Live, Stats, History et Activity dans une seule lecture">
          <TrafficConsole
            metrics={traffic.metrics}
            streams={traffic.streams}
            stats={traffic.stats}
            activity={traffic.activity}
          />
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
