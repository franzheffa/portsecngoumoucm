import Link from "next/link"
import { getSessionUser } from "@/lib/auth"
import { siteConfig } from "@/lib/site"

export async function SiteHeader() {
  const user = await getSessionUser()

  return (
    <header className="sticky top-0 z-50 border-b bg-white/92 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-black text-sm font-semibold text-white">
            N
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.24em] text-black">NGOUMOU</div>
            <div className="text-xs text-neutral-500">Port Sec & ZEMN</div>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-neutral-700 transition hover:text-black">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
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
              <Link href="/auth/register" className="btn-gold">
                Nous contacter
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="border-t border-black/5 lg:hidden">
        <div className="container-shell flex gap-3 overflow-x-auto py-3 text-sm">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-2 text-neutral-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
