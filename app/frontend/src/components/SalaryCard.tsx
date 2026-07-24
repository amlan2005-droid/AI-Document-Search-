import React from "react";
import { FaMoneyBillWave } from "react-icons/fa";

interface SalaryDetails {
    internship_stipend: string;
    ppo_package: string;
}

interface SalaryCardProps {
    salary: SalaryDetails;
}

const SalaryCard: React.FC<SalaryCardProps> = ({ salary }) => {
    const data: Partial<SalaryDetails> = salary || {};
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-300">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                <FaMoneyBillWave className="text-emerald-500" />
                Salary Information
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <strong className="text-xs text-emerald-600 font-medium uppercase tracking-wider block">
                        Internship Stipend
                    </strong>
                    <p className="text-lg text-emerald-900 font-bold mt-1">
                        {data.internship_stipend || "Not Mentioned"}
                    </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <strong className="text-xs text-blue-600 font-medium uppercase tracking-wider block">
                        PPO Package
                    </strong>
                    <p className="text-lg text-blue-900 font-bold mt-1">
                        {data.ppo_package || "Not Mentioned"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SalaryCard;
