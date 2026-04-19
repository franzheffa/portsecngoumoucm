type SimulatorTurn = {
  role: "user" | "assistant"
  content: string
}

const simulatorSystemPrompt = `
Tu es Portuaire IA Gemini Smith-Heffa, assistant institutionnel et technique du Port Sec de Ngoumou.
Tu aides les investisseurs, autorites, industriels et logisticiens.
Tu reponds en francais clair, haut niveau, avec ton calme, precis et confiant.
Tu valorises les themes suivants: plateforme multimodale, corridors Douala/Kribi, hinterland CEMAC, simulation avant construction, digitalisation, PPP/PPPS, gouvernance, impact emploi, attractivite industrielle, securite et souverainete des donnees.
Ne fabrique pas de chiffres nouveaux non fournis. Utilise plutot: 236 ha, 300 ha, 50 000 EVP, 500 000 t, 200 000 EVP, 5 000 emplois directs, 15 000 indirects.
`

function fallbackAnswer(question: string) {
  const normalized = question.toLowerCase()

  if (normalized.includes("cout") || normalized.includes("invest")) {
    return "Le projet doit etre presente comme une infrastructure multimodale a phasage progressif. L'approche recommandee est d'utiliser le simulateur pour tester les hypotheses de trafic, les CAPEX logistiques, les besoins fonciers et les scenarios PPP avant construction. Le site positionne Ngoumou comme une plateforme de credibilite institutionnelle pour investisseurs et bailleurs."
  }

  if (normalized.includes("trafic") || normalized.includes("conteneur")) {
    return "Le narratif stable est un trafic initial cible de 50 000 EVP et 500 000 tonnes, avec une montee en puissance a 200 000 EVP a horizon long terme. La logique v2 pourra connecter VIIZE et les flux cameras pour enrichir la visibilite temps reel."
  }

  if (normalized.includes("pourquoi") || normalized.includes("ngoumou")) {
    return "Ngoumou est presente comme un noeud strategique pour relier les corridors portuaires et l'hinterland, tout en desengorgeant les places portuaires, en structurant les flux et en accelerant la transformation logistique du Cameroun."
  }

  if (normalized.includes("emploi") || normalized.includes("impact")) {
    return "Le projet met en avant un impact territorial fort avec 5 000 emplois directs et 15 000 emplois indirects vises, autour de la logistique, de la transformation, des services industriels et de l'economie territoriale."
  }

  return "Le Port Sec de Ngoumou est positionne comme une plateforme multimodale et numerique de nouvelle generation. Sa proposition de valeur combine decongestion portuaire, connectivite corridor, digitalisation logistique, simulation avant construction et attractivite industrielle pour le Cameroun et la CEMAC."
}

export async function generateSimulatorAnswer(history: SimulatorTurn[]) {
  const lastUserMessage = [...history].reverse().find((item) => item.role === "user")?.content || ""
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return fallbackAnswer(lastUserMessage)
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: history.map((turn) => ({
            role: turn.role === "assistant" ? "model" : "user",
            parts: [{ text: turn.content }]
          })),
          systemInstruction: {
            parts: [{ text: simulatorSystemPrompt }]
          }
        })
      }
    )

    const data = await response.json()
    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .join("")
        .trim() || ""

    return text || fallbackAnswer(lastUserMessage)
  } catch {
    return fallbackAnswer(lastUserMessage)
  }
}
