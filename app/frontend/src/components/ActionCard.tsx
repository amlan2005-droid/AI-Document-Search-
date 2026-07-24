import React from "react";
import { FaCheckCircle } from "react-icons/fa";

interface ActionsCardProps {
    actions: string[];
}

const ActionsCard: React.FC<ActionsCardProps> = ({
    actions = [],
}) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-800">
                <FaCheckCircle className="text-emerald-500" />
                Required Actions
            </h2>

            <ul className="list-disc pl-5 space-y-2">
                {actions.map((action, index) => (
                    <li key={index}>
                        {action}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ActionsCard;