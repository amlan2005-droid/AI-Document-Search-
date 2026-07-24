import React, { useState, useEffect, useRef } from "react";
import { askQuestion } from "../services/documentService";

interface Message {
    id: string;
    sender: "user" | "ai";
    text: string;
    timestamp: Date;
}

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            sender: "ai",
            text: "👋 Hello! Upload a document and ask me anything.",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Scroll to bottom on new messages
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async () => {
        const trimmedInput = input.trim();
        if (!trimmedInput || loading) return;

        // Reset input immediately for responsiveness
        setInput("");

        const userMessage: Message = {
            id: `user-${Date.now()}`,
            sender: "user",
            text: trimmedInput,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setLoading(true);

        try {
            const data = await askQuestion(trimmedInput);
            
            const aiMessage: Message = {
                id: `ai-${Date.now()}`,
                sender: "ai",
                text: data.answer || "I couldn't generate an answer. Please verify the document has been successfully processed.",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error: any) {
            console.error("Failed to fetch response:", error);
            const errMsg = error.response?.data?.detail || error.message || "Service unavailable";
            const errorMessage: Message = {
                id: `error-${Date.now()}`,
                sender: "ai",
                text: `⚠️ Error: ${errMsg}`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    return (
        <div className="p-8">
            <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-12rem)] min-h-[480px]">
                {/* Chat Window */}
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col flex-1 overflow-hidden">
                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col bg-slate-50/50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex flex-col gap-1 max-w-[70%] ${
                                    msg.sender === "user" ? "self-end" : "self-start"
                                }`}
                            >
                                <div
                                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all duration-200 ${
                                        msg.sender === "user"
                                            ? "bg-blue-600 text-white rounded-tr-none"
                                            : "bg-white text-slate-800 border border-slate-200/80 rounded-tl-none"
                                    }`}
                                >
                                    {msg.text}
                                </div>
                                <span className={`text-[10px] text-slate-400 px-1 ${
                                    msg.sender === "user" ? "text-right" : "text-left"
                                }`}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        ))}

                        {/* Animated Thinking/Loading Indicator */}
                        {loading && (
                            <div className="flex flex-col gap-1 self-start max-w-[70%]">
                                <div className="bg-white text-slate-800 border border-slate-200/80 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5 min-w-[60px]">
                                    <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Bar Area */}
                    <div className="border-t border-slate-100 p-4 bg-white flex gap-3 items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={loading}
                            placeholder={loading ? "AI is processing..." : "Ask a question about your document..."}
                            className="flex-1 border border-slate-200 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:bg-slate-50 transition-all placeholder-slate-400 text-slate-700"
                        />

                        <button
                            onClick={handleSend}
                            disabled={loading || !input.trim()}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-medium text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg disabled:shadow-none transition-all duration-200 flex-shrink-0"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;