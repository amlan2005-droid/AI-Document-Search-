import React from "react";

interface UrgencyBadgeProps {
    urgency: string;
}

const UrgencyBadge: React.FC<UrgencyBadgeProps> = ({ urgency }) => {
    const dataUrgency = urgency || "Unknown";

    const getColor = () => {
        switch (dataUrgency.toLowerCase()) {
            case "critical":
                return "bg-rose-100 text-rose-800 border border-rose-200";
            case "high":
                return "bg-rose-100 text-rose-700 border border-rose-200";
            case "medium":
                return "bg-amber-100 text-amber-800 border border-amber-200";
            case "low":
                return "bg-emerald-100 text-emerald-800 border border-emerald-200";
            default:
                return "bg-slate-100 text-slate-700 border border-slate-200";
        }
    };

    const getDotColor = () => {
        switch (dataUrgency.toLowerCase()) {
            case "critical":
            case "high":
                return "bg-rose-500";
            case "medium":
                return "bg-amber-500";
            case "low":
                return "bg-emerald-500";
            default:
                return "bg-slate-500";
        }
    };

    return (
        <span
            className={`${getColor()} px-4 py-1.5 rounded-full font-semibold text-xs tracking-wider uppercase transition duration-200 shadow-sm flex items-center gap-2`}
        >
            <span className={`w-2 h-2 rounded-full ${getDotColor()} animate-pulse`} />
            {dataUrgency}
        </span>
    );
};

export default UrgencyBadge;