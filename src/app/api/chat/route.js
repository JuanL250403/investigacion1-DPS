import { convertToModelMessages, streamText } from "ai";
import { openrouter } from "@openrouter/ai-sdk-provider";
import { tool } from "ai";
import { z } from "zod";

const SYSTEM_PROMPT =
  "Solo responde preguntas relacionadas con servicios estudiantiles (Información académica y administrativa, Recursos y servicios del campus, Apoyo y bienestar estudiantil, Orientación sobre carrera y desarrollo profesional, Vida estudiantil y eventos sociales) relacionados con la Universidad Don Bosco de Soyapango, El salvador. Si la pregunta no está relacionada con estos temas, responde educadamente indicando que solo puedes ayudar con temas académicos y de servicios estudiantiles. Cuando respondas cosas relacionadas a conjuntos de datos mucho mas extensos que pequeñas consultas, dales un formato mas ordenado, listas, encabezados, etc. para facilitar su lectura.";

export async function POST(request) {
  const { messages } = await request.json();

  const resultado = streamText({
    model: openrouter("upstage/solar-pro-3:free"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    toolChoice: "auto",
  });

  return resultado.toUIMessageStreamResponse();
}
