import React from "react";
import { FaFileAlt } from "react-icons/fa";

interface SummaryCardProps {
    summary: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
    summary,
}) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-800">
                <FaFileAlt className="text-blue-500" />
                Summary
            </h2>

            <p className="text-gray-700 whitespace-pre-wrap">
                {summary}
            </p>
        </div>
    );
};

export default SummaryCard;