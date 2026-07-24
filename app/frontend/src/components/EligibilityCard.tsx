import React from "react";
import { FaGraduationCap } from "react-icons/fa";

export interface Eligibility {
    year_of_passing: string;
    nationality: string;
    minimum_age: number;
    backlogs_allowed: boolean;
    streams: string[];
}

interface EligibilityCardProps {
    eligibility: Eligibility;
}

const EligibilityCard: React.FC<EligibilityCardProps> = ({ eligibility }) => {
    // Safely handle missing eligibility prop
    const data: Partial<Eligibility> = eligibility || {};
    const streams = data.streams || [];

    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                <FaGraduationCap className="text-indigo-500" />
                Eligibility Criteria
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition duration-300 hover:shadow-sm">
                    <strong className="text-xs text-gray-500 font-medium uppercase tracking-wider block">Year</strong>
                    <p className="text-sm text-gray-800 font-semibold mt-1">
                        {data.year_of_passing || "Not Mentioned"}
                    </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition duration-300 hover:shadow-sm">
                    <strong className="text-xs text-gray-500 font-medium uppercase tracking-wider block">Nationality</strong>
                    <p className="text-sm text-gray-800 font-semibold mt-1">
                        {data.nationality || "Not Mentioned"}
                    </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition duration-300 hover:shadow-sm">
                    <strong className="text-xs text-gray-500 font-medium uppercase tracking-wider block">Age Limit</strong>
                    <p className="text-sm text-gray-800 font-semibold mt-1">
                        {data.minimum_age != null ? `${data.minimum_age}+ Years` : "Not Mentioned"}
                    </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition duration-300 hover:shadow-sm">
                    <strong className="text-xs text-gray-500 font-medium uppercase tracking-wider block">Backlogs</strong>
                    <p className="text-sm text-gray-800 font-semibold mt-1">
                        {data.backlogs_allowed === true ? "Allowed" : data.backlogs_allowed === false ? "Not Allowed" : "Not Mentioned"}
                    </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 transition duration-300 hover:shadow-sm col-span-2 md:col-span-1">
                    <strong className="text-xs text-gray-500 font-medium uppercase tracking-wider block">Streams</strong>
                    <p className="text-sm text-gray-800 font-semibold mt-1 break-words">
                        {streams.length > 0 ? streams.join(", ") : "Not Mentioned"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EligibilityCard;