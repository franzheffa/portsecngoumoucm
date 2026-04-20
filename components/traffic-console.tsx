import Image from "next/image"

type TrafficConsoleProps = {
  metrics: Array<{ label: string; value: string; detail: string }>
  streams: Array<{
    id: string
    title: string
    zone: string
    site: string
    status: string
    image: string
    direction: string
    counts: Array<{ label: string; value: string }>
  }>
  stats: Array<{
    bucketLabel: string
    truckCount: number
    containerCount: number
    personCount: number
    avgTransitMinutes: number
  }>
  activity: Array<{
    id: string
    stream: string
    happenedAt: string
    objectClass: string
    confidence: number
    lane: string
    direction: string
    containerFormat: string | null
    thumbnail: string
  }>
}

export function TrafficConsole({ metrics, streams, stats, activity }: TrafficConsoleProps) {
  return (
    <div className="grid gap-10">
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="card-surface p-6">
            <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">{metric.label}</div>
            <div className="mt-3 text-4xl font-semibold">{metric.value}</div>
            <p className="mt-3 text-sm leading-7 text-neutral-600">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="grid gap-6">
          <div className="flex flex-wrap gap-3">
            {["Live", "Stats", "History", "Activity"].map((tab) => (
              <div key={tab} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black">
                {tab}
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {streams.map((stream) => (
              <article key={stream.id} className="card-surface overflow-hidden">
                <div className="relative aspect-[16/10] bg-neutral-100">
                  <Image src={stream.image} alt={stream.title} fill className="object-cover" />
                  <div className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs text-white">
                    {stream.status}
                  </div>
                </div>
                <div className="grid gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{stream.title}</h3>
                      <p className="text-sm text-neutral-600">{stream.zone} • {stream.direction}</p>
                    </div>
                    <div className="rounded-full bg-[#C89B3C]/15 px-3 py-1 text-xs font-medium text-[#A67C1A]">
                      {stream.site}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {stream.counts.map((count) => (
                      <div key={count.label} className="rounded-2xl border border-black/10 p-3 text-center">
                        <div className="text-xl font-semibold">{count.value}</div>
                        <div className="text-xs uppercase tracking-[0.16em] text-neutral-500">{count.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="gold-chip">Activity</div>
          <h3 className="mt-5 text-2xl font-semibold">Evenements recents</h3>
          <div className="mt-6 grid gap-4">
            {activity.map((item) => (
              <article key={item.id} className="grid grid-cols-[72px_1fr] gap-4 rounded-3xl border border-black/10 p-3">
                <div className="relative h-[72px] overflow-hidden rounded-2xl bg-neutral-100">
                  <Image src={item.thumbnail} alt={item.objectClass} fill className="object-cover" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-black">
                    {item.objectClass} • {item.containerFormat || item.lane}
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-neutral-500">{item.stream}</p>
                  <p className="mt-2 text-sm text-neutral-600">
                    lane {item.lane} • {item.direction} • confidence {(item.confidence * 100).toFixed(0)}%
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card-surface p-6">
          <div className="gold-chip">Stats</div>
          <h3 className="mt-5 text-2xl font-semibold">Buckets de trafic</h3>
          <div className="mt-6 grid gap-4">
            {stats.map((item) => (
              <div key={item.bucketLabel} className="rounded-3xl border border-black/10 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="text-lg font-semibold">{item.bucketLabel}</div>
                  <div className="text-sm text-neutral-500">{item.avgTransitMinutes.toFixed(1)} min</div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                  <div>Camions: <span className="font-semibold">{item.truckCount}</span></div>
                  <div>Conteneurs: <span className="font-semibold">{item.containerCount}</span></div>
                  <div>Personnes: <span className="font-semibold">{item.personCount}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface bg-black p-6 text-white">
          <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">History</div>
          <h3 className="mt-5 text-2xl font-semibold">Lecture historique du corridor</h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300">
            Le module history rassemble les points de passage, les volumes classes et la tendance
            de transit pour preparer la future console complete Viize Traffic.
          </p>
          <div className="mt-6 grid gap-4">
            {stats.map((item) => (
              <div key={item.bucketLabel} className="rounded-3xl border border-white/10 px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm uppercase tracking-[0.16em] text-[#C89B3C]">{item.bucketLabel}</div>
                  <div className="text-sm text-neutral-400">{item.truckCount + item.containerCount} objets classes</div>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-[#C89B3C]"
                    style={{ width: `${Math.min(100, item.truckCount)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
