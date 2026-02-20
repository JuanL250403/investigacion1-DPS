import { convertToModelMessages, generateText, streamText } from "ai";
import { openrouter } from "@openrouter/ai-sdk-provider";

export async function POST(request) {
    const {messages} = await request.json();

    const resultado = streamText({
        model: openrouter('upstage/solar-pro-3:free'),        
        messages: await convertToModelMessages(messages)
    });

    return resultado.toUIMessageStreamResponse();
}