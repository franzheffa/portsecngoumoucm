import { getPrisma } from "@/lib/prisma"
import { siteConfig } from "@/lib/site"

type SeedStream = {
  slug: string
  name: string
  zone: string
  site: string
  status: string
  image: string
  direction: string
}

const seedStreams: SeedStream[] = [
  {
    slug: "edea-01",
    name: "Edea pilote station 01",
    zone: "Entree corridor",
    site: "Station pilote Edea",
    status: "Live",
    image: "/traffic/edea-road-1.jpg",
    direction: "Port -> Ngoumou"
  },
  {
    slug: "edea-02",
    name: "Edea pilote station 02",
    zone: "Comptage et classification",
    site: "Station pilote Edea",
    status: "Analyse active",
    image: "/traffic/edea-road-2.jpg",
    direction: "Ngoumou -> Port"
  },
  {
    slug: "edea-03",
    name: "Edea pilote station 03",
    zone: "Voie lourde",
    site: "Station pilote Edea",
    status: "Inference edge",
    image: "/traffic/edea-road-3.jpg",
    direction: "Mixte"
  }
]

const seedBuckets = [
  {
    bucketLabel: "06:00",
    truckCount: 42,
    containerCount: 18,
    busCount: 4,
    lightVehicleCount: 13,
    personCount: 6,
    avgTransitMinutes: 15.2
  },
  {
    bucketLabel: "09:00",
    truckCount: 58,
    containerCount: 31,
    busCount: 5,
    lightVehicleCount: 19,
    personCount: 10,
    avgTransitMinutes: 17.6
  },
  {
    bucketLabel: "12:00",
    truckCount: 74,
    containerCount: 40,
    busCount: 6,
    lightVehicleCount: 23,
    personCount: 11,
    avgTransitMinutes: 18.8
  },
  {
    bucketLabel: "15:00",
    truckCount: 67,
    containerCount: 33,
    busCount: 7,
    lightVehicleCount: 22,
    personCount: 12,
    avgTransitMinutes: 19.4
  }
]

const seedActivities = [
  {
    objectClass: "truck",
    confidence: 0.93,
    lane: "R1",
    direction: "Port -> Ngoumou",
    containerFormat: "40 ft",
    thumbnail: "/traffic/edea-road-4.jpg"
  },
  {
    objectClass: "container",
    confidence: 0.89,
    lane: "R2",
    direction: "Ngoumou -> Port",
    containerFormat: "20 ft",
    thumbnail: "/traffic/edea-road-3.jpg"
  },
  {
    objectClass: "truck",
    confidence: 0.91,
    lane: "R0",
    direction: "Port -> Ngoumou",
    containerFormat: "Flatbed",
    thumbnail: "/traffic/edea-road-2.jpg"
  },
  {
    objectClass: "bus",
    confidence: 0.87,
    lane: "R1",
    direction: "Mixte",
    containerFormat: null,
    thumbnail: "/traffic/edea-road-1.jpg"
  }
]

export async function ensureTrafficSeed() {
  const prisma = getPrisma()
  if (!prisma) {
    return
  }

  for (const stream of seedStreams) {
    const streamRecord = await prisma.trafficStream.upsert({
      where: { slug: stream.slug },
      create: stream,
      update: {
        name: stream.name,
        zone: stream.zone,
        site: stream.site,
        status: stream.status,
        image: stream.image,
        direction: stream.direction
      }
    })

    const snapshotCount = await prisma.trafficSnapshot.count({
      where: { streamId: streamRecord.id }
    })

    if (snapshotCount === 0) {
      for (let index = 0; index < seedBuckets.length; index += 1) {
        const bucket = seedBuckets[index]
        await prisma.trafficSnapshot.create({
          data: {
            streamId: streamRecord.id,
            bucketLabel: bucket.bucketLabel,
            capturedAt: new Date(Date.now() - (seedBuckets.length - index) * 60 * 60 * 1000),
            truckCount: bucket.truckCount + index * 4,
            containerCount: bucket.containerCount + index * 3,
            busCount: bucket.busCount,
            lightVehicleCount: bucket.lightVehicleCount + index * 2,
            personCount: bucket.personCount,
            avgTransitMinutes: bucket.avgTransitMinutes + index * 0.4
          }
        })
      }
    }

    const activityCount = await prisma.trafficActivity.count({
      where: { streamId: streamRecord.id }
    })

    if (activityCount === 0) {
      for (let index = 0; index < seedActivities.length; index += 1) {
        const activity = seedActivities[index]
        await prisma.trafficActivity.create({
          data: {
            streamId: streamRecord.id,
            happenedAt: new Date(Date.now() - (index + 1) * 7 * 60 * 1000),
            objectClass: activity.objectClass,
            confidence: activity.confidence,
            lane: activity.lane,
            direction: activity.direction,
            containerFormat: activity.containerFormat,
            thumbnail: activity.thumbnail
          }
        })
      }
    }
  }
}

export async function getTrafficDashboardData() {
  const prisma = getPrisma()

  if (!prisma) {
    return {
      metrics: siteConfig.trafficMetrics,
      streams: siteConfig.trafficStreams.map((stream) => ({
        ...stream,
        site: "Station pilote Edea",
        direction: "Corridor mixte"
      })),
      stats: [],
      activity: []
    }
  }

  await ensureTrafficSeed()

  const streams = await prisma.trafficStream.findMany({
    include: {
      snapshots: {
        orderBy: { capturedAt: "desc" },
        take: 1
      }
    },
    orderBy: { name: "asc" }
  })

  const stats = await prisma.trafficSnapshot.findMany({
    orderBy: { capturedAt: "asc" },
    take: 12
  })

  const activity = await prisma.trafficActivity.findMany({
    include: { stream: true },
    orderBy: { happenedAt: "desc" },
    take: 10
  })

  const totals = stats.reduce(
    (acc, item) => {
      acc.trucks += item.truckCount
      acc.containers += item.containerCount
      acc.persons += item.personCount
      acc.transit += item.avgTransitMinutes
      return acc
    },
    { trucks: 0, containers: 0, persons: 0, transit: 0 }
  )

  const metricCount = stats.length || 1

  return {
    metrics: [
      { label: "Flux aujourd'hui", value: String(totals.trucks + totals.persons), detail: "camions, personnes et flux detectes" },
      { label: "Conteneurs classes", value: String(totals.containers), detail: "20 ft, 40 ft et chassis sur la fenetre recente" },
      { label: "Temps moyen corridor", value: `${(totals.transit / metricCount).toFixed(1)} min`, detail: "temps moyen de passage sur les buckets actifs" },
      { label: "Streams actifs", value: String(streams.length), detail: "cameras et zones pilote connectees" }
    ],
    streams: streams.map((stream) => {
      const latest = stream.snapshots[0]
      return {
        id: stream.slug,
        title: stream.name,
        zone: stream.zone,
        site: stream.site,
        status: stream.status,
        image: stream.image,
        direction: stream.direction,
        counts: [
          { label: "Camions", value: String(latest?.truckCount ?? 0) },
          { label: "Conteneurs", value: String(latest?.containerCount ?? 0) },
          { label: "Legers", value: String(latest?.lightVehicleCount ?? 0) }
        ]
      }
    }),
    stats: stats.map((item) => ({
      bucketLabel: item.bucketLabel,
      truckCount: item.truckCount,
      containerCount: item.containerCount,
      personCount: item.personCount,
      avgTransitMinutes: item.avgTransitMinutes
    })),
    activity: activity.map((item) => ({
      id: item.id,
      stream: item.stream.name,
      happenedAt: item.happenedAt.toISOString(),
      objectClass: item.objectClass,
      confidence: item.confidence,
      lane: item.lane,
      direction: item.direction,
      containerFormat: item.containerFormat,
      thumbnail: item.thumbnail
    }))
  }
}
