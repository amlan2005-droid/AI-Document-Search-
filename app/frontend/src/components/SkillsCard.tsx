import React from "react";
import { FaTools } from "react-icons/fa";

interface SkillsCardProps {
    skills: string[];
}

const SkillsCard: React.FC<SkillsCardProps> = ({
    skills = [],
}) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-800">
                <FaTools className="text-amber-500" />
                Required Skills
            </h2>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default SkillsCard;