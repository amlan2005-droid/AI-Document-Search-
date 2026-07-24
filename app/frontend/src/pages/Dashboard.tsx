import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    FaFileUpload,
    FaRobot,
    FaComments,
    FaClipboardList,
    FaFileAlt,
    FaArrowRight,
} from "react-icons/fa";

// Smooth React Typewriter Component
interface TypewriterProps {
    words: string[];
}

const Typewriter: React.FC<TypewriterProps> = ({ words }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    // Typing and backspacing lifecycle
    useEffect(() => {
        if (subIndex === words[index].length && !reverse) {
            const timeout = setTimeout(() => {
                setReverse(true);
            }, 2200); // Hold the word for 2.2 seconds
            return () => clearTimeout(timeout);
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 45 : 90); // 45ms delete speed, 90ms typing speed

        return () => clearTimeout(timeout);
    }, [subIndex, reverse, index, words]);

    return (
        <span className="inline-block typewriter-cursor font-extrabold text-blue-600 pb-1">
            {words[index].substring(0, subIndex)}
        </span>
    );
};

const Dashboard = () => {
    const cards = [
        {
            title: "Upload Document",
            description: "Upload PDF files for instant AI processing and vector indexing",
            icon: <FaFileUpload size={26} />,
            path: "/upload",
            color: "blue",
            badge: "Start Here",
        },
        {
            title: "Document Insights",
            description: "Extract summaries, action items, skills, and eligibility criteria in seconds",
            icon: <FaRobot size={26} />,
            path: "/insights",
            color: "purple",
            badge: "Comprehensive",
        },
        {
            title: "Chat With Document",
            description: "Ask questions and retrieve semantic answers directly from your PDFs",
            icon: <FaComments size={26} />,
            path: "/chat",
            color: "emerald",
            badge: "Interactive",
        },
        {
            title: "Summary Generator",
            description: "Generate structured, concise, and easy-to-read executive summaries",
            icon: <FaFileAlt size={26} />,
            path: "/summary",
            color: "indigo",
        },
        {
            title: "Action Extractor",
            description: "Identify and extract critical tasks, milestones, and deadlines",
            icon: <FaClipboardList size={26} />,
            path: "/actions",
            color: "amber",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 px-6 sm:px-8 relative overflow-hidden">
            {/* Decorative Ambient Background Blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl"></div>
                <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-indigo-100/30 blur-3xl"></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Centered Hero Header */}
                <div className="text-center mb-16">
                    {/* Pulsing AI Workspace Pill Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100/80 shadow-sm mb-6 animate-pulse">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        AI-Powered Document Hub
                    </div>

                    {/* Centered Title with Typewriter Effect */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                        Your AI{" "}
                        <span className="block mt-2 sm:inline sm:mt-0">
                            <Typewriter
                                words={[
                                    "Document Explainer",
                                    "Summary Generator",
                                    "Insight Extractor",
                                    "PDF Chat Companion",
                                ]}
                            />
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Transform complex files into interactive knowledge. Chat directly, extract action points, search semantically, and generate instant summaries from your documents.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {cards.map((card, index) => {
                        // Configuration for card themes
                        const colors: Record<
                            string,
                            { bg: string; icon: string; border: string; glow: string; text: string }
                        > = {
                            blue: {
                                bg: "bg-blue-50/50 hover:bg-blue-50",
                                icon: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
                                border: "border-blue-100/80 hover:border-blue-200",
                                glow: "hover:shadow-blue-500/5",
                                text: "text-blue-600",
                            },
                            purple: {
                                bg: "bg-purple-50/50 hover:bg-purple-50",
                                icon: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
                                border: "border-purple-100/80 hover:border-purple-200",
                                glow: "hover:shadow-purple-500/5",
                                text: "text-purple-600",
                            },
                            emerald: {
                                bg: "bg-emerald-50/50 hover:bg-emerald-50",
                                icon: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
                                border: "border-emerald-100/80 hover:border-emerald-200",
                                glow: "hover:shadow-emerald-500/5",
                                text: "text-emerald-600",
                            },
                            indigo: {
                                bg: "bg-indigo-50/50 hover:bg-indigo-50",
                                icon: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
                                border: "border-indigo-100/80 hover:border-indigo-200",
                                glow: "hover:shadow-indigo-500/5",
                                text: "text-indigo-600",
                            },
                            amber: {
                                bg: "bg-amber-50/50 hover:bg-amber-50",
                                icon: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
                                border: "border-amber-100/80 hover:border-amber-200",
                                glow: "hover:shadow-amber-500/5",
                                text: "text-amber-600",
                            },
                        };

                        const c = colors[card.color || "blue"];

                        return (
                           <Link
                                key={index}
                                to={card.path}
                                className={`group relative bg-white border border-slate-200/85 rounded-2xl p-6 shadow-sm hover:shadow-xl ${c.glow} -translate-y-0 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
                            >
                                <div>
                                    {/* Icon & Optional Pill Badge */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`p-3.5 rounded-2xl ${c.icon} transition-all duration-300 shadow-sm`}>
                                            {card.icon}
                                        </div>
                                        {card.badge && (
                                            <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${c.text} bg-slate-50 border border-slate-100`}>
                                                {card.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-xl font-bold text-slate-800 group-hover:text-slate-950 transition-colors">
                                        {card.title}
                                    </h2>

                                    {/* Description */}
                                    <p className="text-slate-500 mt-2 text-sm leading-relaxed font-normal">
                                        {card.description}
                                    </p>
                                </div>

                                {/* Interactive Action Link */}
                                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors self-start">
                                    <span>Get Started</span>
                                    <FaArrowRight className="transform group-hover:translate-x-1.5 transition-transform duration-200" size={10} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;