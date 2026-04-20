export const siteConfig = {
  name: "portsecngoumoucm",
  headline: "Port Sec de Ngoumou",
  description:
    "Portail officiel du Port Sec de Ngoumou. Plateforme multimodale, simulation intelligente et trafic corridor en temps reel.",
  url: "https://portsecngoumoucm.vercel.app",
  year: new Date().getFullYear(),
  links: {
    contact: "mailto:contact@portsecngoumou.cm",
    investor: "mailto:invest@portsecngoumou.cm"
  },
  nav: [
    { href: "/projet", label: "Projet" },
    { href: "/viize-trafic", label: "Viize Trafic" },
    { href: "/operations", label: "Operations" },
    { href: "/investisseurs", label: "Investisseurs" },
    { href: "/gouvernance", label: "Gouvernance" },
    { href: "/actualites", label: "Actualites" }
  ],
  metrics: [
    { label: "Emprise operationnelle", value: "236 ha" },
    { label: "Emprise totale", value: "300 ha" },
    { label: "Trafic initial cible", value: "50 000 EVP" },
    { label: "Vrac initial cible", value: "500 000 t" },
    { label: "Horizon long terme", value: "200 000 EVP" },
    { label: "Emplois vises", value: "5 000 directs" }
  ],
  pillars: [
    {
      title: "Decongestion portuaire",
      copy: "Relais logistique pour fluidifier les flux entre Douala, Kribi et l'hinterland CEMAC."
    },
    {
      title: "Connectivite multimodale",
      copy: "Interface rail, route et services logistiques avances pour les chaines regionales."
    },
    {
      title: "Transformation digitale",
      copy: "Port Community System, visibilite temps reel, simulation et automatisation documentaire."
    },
    {
      title: "Attractivite industrielle",
      copy: "Zone economique mixte orientee stockage, transformation, distribution et services a valeur ajoutee."
    }
  ],
  trafficMetrics: [
    { label: "Flux aujourd'hui", value: "1 248", detail: "camions, bus et convois detectes" },
    { label: "Conteneurs classes", value: "684", detail: "20 ft, 40 ft et chassis identifies" },
    { label: "Temps moyen corridor", value: "18 min", detail: "sur la sequence pilote Edea - axe portuaire" },
    { label: "Precision modele", value: "98,2%", detail: "classification vehicules et conteneurs" }
  ],
  trafficStreams: [
    {
      id: "edea-01",
      title: "Edea pilote station 01",
      zone: "Entree corridor",
      image: "/traffic/edea-road-1.jpg",
      status: "Live",
      counts: [
        { label: "Camions", value: "182" },
        { label: "Conteneurs", value: "96" },
        { label: "Bus", value: "14" }
      ]
    },
    {
      id: "edea-02",
      title: "Edea pilote station 02",
      zone: "Comptage et classification",
      image: "/traffic/edea-road-2.jpg",
      status: "Analyse active",
      counts: [
        { label: "Camions", value: "164" },
        { label: "Conteneurs", value: "88" },
        { label: "Legers", value: "43" }
      ]
    },
    {
      id: "edea-03",
      title: "Edea pilote station 03",
      zone: "Voie lourde",
      image: "/traffic/edea-road-3.jpg",
      status: "Inference edge",
      counts: [
        { label: "Camions", value: "203" },
        { label: "Conteneurs", value: "121" },
        { label: "Personnes", value: "19" }
      ]
    }
  ],
  footerLinks: [
    {
      title: "Portail",
      links: [
        { href: "/projet", label: "Le projet" },
        { href: "/viize-trafic", label: "Viize Trafic" },
        { href: "/operations", label: "Operations" }
      ]
    },
    {
      title: "Acces",
      links: [
        { href: "/auth/login", label: "Connexion" },
        { href: "/auth/register", label: "Creer un compte" },
        { href: "/dashboard", label: "Dashboard" }
      ]
    },
    {
      title: "Relations",
      links: [
        { href: "/investisseurs", label: "Investisseurs" },
        { href: "/gouvernance", label: "Gouvernance" },
        { href: "/actualites", label: "Actualites" },
        { href: "mailto:contact@portsecngoumou.cm", label: "Contact" }
      ]
    }
  ]
}
