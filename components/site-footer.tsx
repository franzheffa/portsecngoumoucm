import Image from "next/image"

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t bg-black text-white">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-[1.1fr_1fr_1fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-[#C89B3C]">ZEMN</div>
          <h3 className="mt-3 text-2xl font-semibold">
            Port sec numerique et plateforme multimodale de Ngoumou
          </h3>
          <p className="mt-4 text-sm leading-7 text-neutral-300">
            Un hub logistique enterprise-grade concu pour la fluidite corridor,
            l'attractivite industrielle et la credibilite institutionnelle du Cameroun.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Contact
          </h4>
          <div className="mt-4 space-y-2 text-sm text-neutral-300">
            <p>Ngoumou, Region du Centre, Cameroun</p>
            <p>contact@portsecngoumou.cm</p>
            <p>invest@portsecngoumou.cm</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Ecosysteme
          </h4>
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl bg-white p-4">
              <Image
                src="/partners/google-for-government.svg"
                alt="Google for Government"
                width={420}
                height={60}
                className="h-auto w-full"
              />
            </div>
            <div className="rounded-2xl bg-white p-4">
              <Image
                src="/partners/google-maps.svg"
                alt="Google Maps Platform"
                width={420}
                height={84}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
