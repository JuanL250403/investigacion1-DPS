'use client'
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import Markdown from "react-markdown";

export default function Chatbot() {
    const [prompt, setPrompt] = useState("");
    const { messages, sendMessage } = useChat();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!prompt)
            return;
        sendMessage({ text: prompt });
        setPrompt("");
    }

    return (
        <div className="flex items-stretch justify-stretch min-h-screen bg-black w-full">
            <div className="flex flex-col w-full h-screen bg-gray-950 overflow-hidden">
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-900">
                    {messages.map(message => (
                        <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`w-4/5 lg:w-5/6 xl:w-11/12 px-4 py-2 rounded-lg ${message.role === 'user'
                                    ? 'bg-gradient-to-r from-blue-600 to-blue-600 text-white rounded-br-none'
                                    : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700'
                                }`}>
                                {message.parts.map((part, i) => {
                                    switch (part.type) {
                                        case 'text':
                                            // Si es un mensaje de IA y el texto está vacío, mostrar "pensando"
                                            if (message.role === 'assistant' && !part.text) {
                                                return (
                                                    <div key={`${message.id}-${i}`} className="flex items-center space-x-2 py-1">
                                                        {/* Avatar pequeño de la IA */}
                                                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                                                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                            </svg>
                                                        </div>

                                                        {/* Animación de puntos */}
                                                        <div className="flex items-center space-x-1">
                                                            <span className="text-sm text-gray-300">Pensando</span>
                                                            <div className="flex space-x-1">
                                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            }
                                            // Si tiene texto, mostrar el Markdown normalmente
                                            return <div key={`${message.id}-${i}`} className="wrap-break-word"><Markdown>{part.text}</Markdown></div>;
                                    }
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Form */}
                <form className="p-4 bg-gray-950 border-t border-gray-800" onSubmit={handleSubmit}>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            name="prompt"
                            value={prompt}
                            placeholder="¿En que puedo ayudarte el día de hoy?"
                            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white placeholder-gray-400"
                            onChange={e => setPrompt(e.currentTarget.value)}
                        />
                        <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-600 text-white rounded-full hover:from-blue-700 hover:to-yblue-700 transition-all duration-200 font-semibold shadow-lg shadow-purple-500/20">
                            Enviar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}