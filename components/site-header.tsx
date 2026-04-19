import Link from "next/link"
import { getSessionUser } from "@/lib/auth"

const nav = [
  { href: "#vision", label: "Vision" },
  { href: "#plateforme", label: "Plateforme" },
  { href: "#simulateur", label: "Simulateur IA" },
  { href: "#impacts", label: "Impacts" },
  { href: "#investisseurs", label: "Investisseurs" }
]

export async function SiteHeader() {
  const user = await getSessionUser()

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-black font-semibold text-white">
            N
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] text-black">
              NGOUMOU
            </div>
            <div className="text-xs text-neutral-500">Port Sec & ZEMN</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-700 transition hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link href="/dashboard" className="btn-primary">
                Dashboard
              </Link>
              <form action="/api/auth/logout" method="post">
                <button className="btn-gold" type="submit">
                  Deconnexion
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn-primary">
                Connexion
              </Link>
              <Link href="#contact" className="btn-gold">
                Nous contacter
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
