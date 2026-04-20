import Image from "next/image"
import { siteConfig } from "@/lib/site"

export function TrafficPreview() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      <div className="card-surface overflow-hidden bg-black text-white">
        <div className="p-8">
          <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Viize Trafic</div>
          <h3 className="mt-5 text-3xl font-semibold leading-tight">
            Comptage, classification et metrics corridor en temps reel.
          </h3>
          <p className="mt-4 text-sm leading-7 text-neutral-300">
            Le module live consolide les flux lourds, l'activite conteneurs et la vision terrain
            pour preparer la phase operationnelle du port sec.
          </p>
        </div>

        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {siteConfig.trafficMetrics.map((metric) => (
            <div key={metric.label} className="bg-black px-8 py-6">
              <div className="text-xs uppercase tracking-[0.18em] text-[#C89B3C]">{metric.label}</div>
              <div className="mt-2 text-4xl font-semibold">{metric.value}</div>
              <p className="mt-2 text-sm leading-6 text-neutral-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
        {siteConfig.trafficStreams.slice(0, 2).map((stream) => (
          <article key={stream.id} className="card-surface overflow-hidden">
            <div className="relative aspect-[16/9] bg-neutral-100">
              <Image src={stream.image} alt={stream.title} fill className="object-cover" />
              <div className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-white">
                {stream.status}
              </div>
            </div>
            <div className="grid gap-4 p-5">
              <div>
                <h4 className="text-xl font-semibold">{stream.title}</h4>
                <p className="text-sm text-neutral-600">{stream.zone}</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stream.counts.map((count) => (
                  <div key={count.label} className="rounded-2xl border border-black/10 p-3 text-center">
                      <div className="text-lg font-semibold">{count.value}</div>
                    <div className="text-xs uppercase tracking-[0.16em] text-neutral-500">{count.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
