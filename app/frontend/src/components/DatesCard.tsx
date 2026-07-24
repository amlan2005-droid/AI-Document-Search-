import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

interface DatesCardProps {
    dates: string[];
}

const DatesCard: React.FC<DatesCardProps> = ({
    dates = [],
}) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-800">
                <FaCalendarAlt className="text-rose-500" />
                Important Dates
            </h2>

            <ul className="list-disc pl-5">
                {dates.map((date, index) => (
                    <li key={index}>{date}</li>
                ))}
            </ul>
        </div>
    );
};

export default DatesCard;