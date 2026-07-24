import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import Navbar from "./Navbar";

const AppLayout: React.FC = () => {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-gray-50 font-sans">
            {/* Sidebar component on the left */}
            <Sidebar />

            {/* Main content wrapper on the right */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Navbar component on top */}
                <Navbar />

                {/* Main scrollable page workspace */}
                <main className="flex-1 overflow-y-auto bg-slate-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
