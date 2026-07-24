import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaFileAlt, FaCloudUploadAlt } from "react-icons/fa";

const Navbar: React.FC = () => {
    const location = useLocation();
    const [activeFilename, setActiveFilename] = useState<string | null>(null);

    // Function to check localStorage for the latest filename
    const checkFilename = () => {
        const file = localStorage.getItem("latest_filename");
        setActiveFilename(file);
    };

    useEffect(() => {
        checkFilename();
        
        // Add event listener to listen to storage updates
        const handleStorageChange = () => checkFilename();
        window.addEventListener("storage", handleStorageChange);
        
        // Poll as fallback because storage event does not trigger in the same tab
        const interval = setInterval(checkFilename, 2000);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
            clearInterval(interval);
        };
    }, [location.pathname]);

    // Helper to get formatted page title
    const getPageTitle = () => {
        switch (location.pathname) {
            case "/":
                return "Dashboard";
            case "/upload":
                return "Upload Document";
            case "/insights":
                return "Document Insights";
            case "/chat":
                return "Chat with Document";
            case "/summary":
                return "Summary Generator";
            case "/actions":
                return "Action Item Extractor";
            default:
                return "Workspace";
        }
    };

    return (
        <header className="bg-white border-b border-slate-200 h-16 min-h-[4rem] px-8 flex justify-between items-center z-10 shadow-sm">
            {/* Left: Dynamic Title */}
            <div>
                <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                    {getPageTitle()}
                </h2>
            </div>

            {/* Right: Active Document & Status info */}
            <div className="flex items-center gap-6">
                {activeFilename ? (
                    <div className="flex items-center gap-2.5 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-xl text-blue-700 text-sm font-medium shadow-sm transition duration-150">
                        <FaFileAlt className="text-blue-500 flex-shrink-0" size={14} />
                        <span className="max-w-[200px] truncate" title={activeFilename}>
                            {activeFilename}
                        </span>
                    </div>
                ) : (
                    location.pathname !== "/upload" && (
                        <Link
                            to="/upload"
                            className="flex items-center gap-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3.5 py-1.5 rounded-xl text-amber-700 text-sm font-medium transition duration-150"
                        >
                            <FaCloudUploadAlt size={16} />
                            <span>Upload a PDF to start</span>
                        </Link>
                    )
                )}

                {/* API Status Indicator */}
                <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        System Online
                    </span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;