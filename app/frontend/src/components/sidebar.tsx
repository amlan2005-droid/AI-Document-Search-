import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
    FaHome,
    FaFileUpload,
    FaRobot,
    FaComments,
    FaFileAlt,
    FaClipboardList,
} from "react-icons/fa";

const Sidebar: React.FC = () => {
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", path: "/", icon: <FaHome size={18} /> },
        { name: "Upload PDF", path: "/upload", icon: <FaFileUpload size={18} /> },
        { name: "Insights", path: "/insights", icon: <FaRobot size={18} /> },
        { name: "Chat with PDF", path: "/chat", icon: <FaComments size={18} /> },
        { name: "Summary", path: "/summary", icon: <FaFileAlt size={18} /> },
        { name: "Actions", path: "/actions", icon: <FaClipboardList size={18} /> },
    ];

    return (
        <aside className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shadow-xl">
            {/* Branding Section */}
            <div className="p-6 border-b border-slate-800">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
                        D
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                        DocuMind AI
                    </span>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1.5">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group relative ${
                                isActive
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                                    : "hover:bg-slate-800/60 hover:text-white text-slate-400"
                            }`}
                        >
                            {isActive && (
                                <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-md" />
                            )}
                            <span className={`${isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300 transition-colors"}`}>
                                {item.icon}
                            </span>
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-center">
                <p className="text-xs text-slate-600">v1.0.0 • AI Powered</p>
            </div>
        </aside>
    );
};

export default Sidebar;