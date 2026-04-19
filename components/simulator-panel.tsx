'use client'

import { useState, useTransition } from "react"

type Message = {
  role: "user" | "assistant"
  content: string
}

const starterPrompts = [
  "Pourquoi Ngoumou est-il strategique pour le Cameroun ?",
  "Comment la simulation aide-t-elle avant construction ?",
  "Quel est l'interet pour les investisseurs regionaux ?"
]

export function SimulatorPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Je suis Portuaire IA Gemini Smith-Heffa. Je peux expliquer la strategie corridor, les hypotheses trafic, la logique PPP et l'interet de la simulation avant construction."
    }
  ])
  const [question, setQuestion] = useState("")
  const [isPending, startTransition] = useTransition()

  function ask(prompt: string) {
    const nextMessages: Message[] = [...messages, { role: "user", content: prompt }]
    setMessages(nextMessages)
    setQuestion("")

    startTransition(async () => {
      const response = await fetch("/api/simulator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      })

      const data = await response.json()
      setMessages((current) => [...current, { role: "assistant", content: data.answer || "Reponse indisponible." }])
    })
  }

  return (
    <div className="card-surface overflow-hidden">
      <div className="border-b bg-black px-6 py-5 text-white">
        <div className="gold-chip border-white/10 bg-white/5 text-[#C89B3C]">Simulateur IA</div>
        <h3 className="mt-4 text-2xl font-semibold">Portuaire IA Gemini Smith-Heffa</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-300">
          Simulateur institutionnel pour tester le narratif investisseur, les questions ministerielles
          et les scenarios de mise en marche du port sec numerique.
        </p>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[0.72fr_0.28fr]">
        <div className="space-y-4">
          <div className="max-h-[480px] space-y-4 overflow-auto rounded-3xl border border-black/10 bg-neutral-50 p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-7 ${
                  message.role === "assistant"
                    ? "bg-white text-neutral-800 shadow-sm"
                    : "ml-auto bg-black text-white"
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (question.trim()) ask(question.trim())
            }}
            className="flex flex-col gap-3"
          >
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Pose une question sur la gouvernance, le trafic, la simulation, les impacts ou le phasage..."
              className="min-h-[120px] rounded-3xl border border-black/10 p-4 outline-none"
            />
            <div className="flex flex-wrap gap-3">
              <button disabled={isPending || !question.trim()} className="btn-primary" type="submit">
                {isPending ? "Analyse en cours..." : "Interroger le simulateur"}
              </button>
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  setMessages([messages[0]])
                  setQuestion("")
                }}
              >
                Reinitialiser
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-black/10 bg-neutral-50 p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">Prompts rapides</div>
            <div className="mt-4 grid gap-3">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => ask(prompt)}
                  className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-left text-sm leading-6 transition hover:border-[#C89B3C]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">Usage v1</div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-neutral-700">
              <li>Questions des autorites et ministeres</li>
              <li>Presentation investisseurs et bailleurs</li>
              <li>Pedagogie projet et phasage</li>
              <li>Preparation de la v2 live traffic avec VIIZE</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
