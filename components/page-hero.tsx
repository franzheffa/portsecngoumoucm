type PageHeroProps = {
  eyebrow: string
  title: string
  copy: string
}

export function PageHero({ eyebrow, title, copy }: PageHeroProps) {
  return (
    <section className="border-b">
      <div className="container-shell py-16 md:py-24">
        <div className="gold-chip">{eyebrow}</div>
        <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-700 md:text-xl">
          {copy}
        </p>
      </div>
    </section>
  )
}
