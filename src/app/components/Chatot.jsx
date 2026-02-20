'use client'
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import Markdown from "react-markdown";

export default function Chatot() {
    const [prompt, setPrompt] = useState("");
    const { messages, sendMessage, get } = useChat()

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!prompt)
            return;
        sendMessage({ text: prompt });
        setPrompt("");
    }

    return (
        <div className="flex items-stretch justify-stretch min-h-screen bg-linear-to-br from-purple-100 to-blue-100 w-full" >
            <div className="flex flex-col w-full h-screen bg-white overflow-hidden">
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                    {messages.map(message => (
                        <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`w-4/5 lg:w-5/6 xl:w-11/12 px-4 py-2 rounded-lg ${message.role === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-900 rounded-bl-none'}`}>
                                {message.parts.map((part, i) => {
                                    switch (part.type) {
                                        case 'text':
                                            return <div key={`${message.id}-${i}`} className="wrap-break-word"><Markdown>{part.text}</Markdown></div>;
                                    }
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Form */}
                <form className="p-4 bg-white border-t border-gray-300" onSubmit={handleSubmit}>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            name="prompt"
                            value={prompt}
                            placeholder="Escribe tu mensaje..."
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            onChange={e => setPrompt(e.currentTarget.value)}
                        />
                        <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors font-semibold">
                            Enviar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}