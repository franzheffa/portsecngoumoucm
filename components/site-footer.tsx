import Image from "next/image"
import { siteConfig } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-20 bg-black text-white">
      <div className="container-shell py-14 md:py-20">
        <div className="grid gap-10 xl:grid-cols-[1.1fr_1.4fr]">
          <div className="space-y-6">
            <div className="text-sm uppercase tracking-[0.24em] text-[#C89B3C]">ZEMN</div>
            <h3 className="max-w-xl text-3xl font-semibold leading-tight">
              Port sec numerique, plateforme multimodale et intelligence trafic pour le Cameroun.
            </h3>
            <p className="max-w-xl text-sm leading-8 text-neutral-300">
              Un portail institutionnel concu pour la credibilite Etat, investisseurs, partenaires
              logistiques et demonstration du futur systeme live du corridor.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">Contact</div>
              <div className="mt-4 space-y-3 text-sm text-neutral-300">
                <p>Ngoumou, Region du Centre, Cameroun</p>
                <p>contact@portsecngoumou.cm</p>
                <p>invest@portsecngoumou.cm</p>
              </div>
            </div>

            {siteConfig.footerLinks.map((group) => (
              <div key={group.title}>
                <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{group.title}</div>
                <div className="mt-4 grid gap-3 text-sm">
                  {group.links.map((link) => (
                    <a key={link.href} href={link.href} className="text-neutral-300 transition hover:text-white">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.75rem] bg-white p-5">
            <Image
              src="/partners/google-for-government.svg"
              alt="Google for Government"
              width={420}
              height={60}
              className="h-auto w-full"
            />
          </div>
          <div className="rounded-[1.75rem] bg-white p-5">
            <Image
              src="/partners/google-maps.svg"
              alt="Google Maps Platform"
              width={420}
              height={84}
              className="h-auto w-full"
            />
          </div>
          <div className="rounded-[1.75rem] bg-white p-5">
            <Image
              src="/partners/google-security-operations.svg"
              alt="Google Security Operations"
              width={420}
              height={160}
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-neutral-400 md:flex-row md:items-center md:justify-between">
          <p>{siteConfig.year} Buttertech Inc. • Port Sec de Ngoumou • Portail officiel</p>
          <p>Simulation, gouvernance, corridor et Viize Trafic en preparation operationnelle</p>
        </div>
      </div>
    </footer>
  )
}
