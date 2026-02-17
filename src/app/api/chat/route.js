import { convertToModelMessages, generateText, streamText } from "ai";
import { google } from '@ai-sdk/google';

export async function POST(request) {
    const {messages} = await request.json();

    const resultado = streamText({
        model: google('gemini-3-flash-preview'),        
        messages: await convertToModelMessages(messages)
    });

    return resultado.toUIMessageStreamResponse();
}