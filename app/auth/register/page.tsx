import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell py-16">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-surface p-8">
            <div className="gold-chip">Partenaires & investisseurs</div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight">
              Ouvrir un compte institutionnel
            </h1>
            <p className="mt-5 text-sm leading-7 text-neutral-600">
              Cette premiere version securise l'acces au dashboard, au simulateur et aux espaces de travail.
            </p>
          </div>

          <form action="/api/register" method="post" className="card-surface grid gap-4 p-8">
            <input name="name" placeholder="Nom complet" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" required />
            <input name="organization" placeholder="Organisation" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
            <input name="email" type="email" placeholder="nom@organisation.com" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" required />
            <input name="password" type="password" placeholder="Mot de passe" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" required />
            <button type="submit" className="btn-gold mt-2">
              Creer le compte
            </button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
