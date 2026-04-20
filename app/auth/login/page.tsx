import Link from "next/link"
import { redirect } from "next/navigation"
import { authenticateUser, getSessionUser, persistSession } from "@/lib/auth"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const user = await getSessionUser()
  if (user) {
    redirect("/dashboard")
  }

  const params = await searchParams

  async function login(formData: FormData) {
    "use server"

    const email = String(formData.get("email") || "").trim().toLowerCase()
    const password = String(formData.get("password") || "")

    const user = await authenticateUser(email, password)
    if (!user) {
      redirect("/auth/login?error=1")
    }

    await persistSession(user.id)
    redirect("/dashboard")
  }

  return (
    <>
      <SiteHeader />
      <main className="container-shell py-16">
        <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[1fr_0.95fr]">
          <div className="card-surface bg-black p-10 text-white">
            <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Acces securise</div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
              Espace institutionnel et console projet
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-neutral-300">
              Connexion reservee aux partenaires, investisseurs, autorites et equipe operatoire.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                "Dashboard institutionnel",
                "Simulateur portuaire IA",
                "Acces a Viize Trafic"
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 px-4 py-4 text-sm text-neutral-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-black">Connexion</h2>
            <p className="mt-3 text-sm leading-7 text-neutral-600">
              Utilisez votre acces pour ouvrir le portail et ses modules prives.
            </p>

            {params.error ? (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                Identifiants invalides ou environnement base non disponible.
              </div>
            ) : null}

            <form action={login} className="mt-8 grid gap-4">
              <input
                name="email"
                type="email"
                placeholder="nom@organisation.com"
                className="rounded-2xl border border-black/10 px-4 py-4 outline-none"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Mot de passe"
                className="rounded-2xl border border-black/10 px-4 py-4 outline-none"
                required
              />
              <button className="btn-primary mt-2 w-full" type="submit">
                Ouvrir le portail
              </button>
            </form>

            <div className="mt-6 text-sm text-neutral-600">
              Pas encore de compte ?{" "}
              <Link href="/auth/register" className="font-medium text-black underline">
                Creer un acces
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
