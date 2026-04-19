import type { ReactNode } from "react"

export function Section({
  id,
  eyebrow,
  title,
  children
}: {
  id?: string
  eyebrow?: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="container-shell">
        {eyebrow ? <div className="gold-chip">{eyebrow}</div> : null}
        <h2 className="section-title mt-5 max-w-4xl">{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
