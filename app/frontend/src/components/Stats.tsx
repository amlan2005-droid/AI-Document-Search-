import { FaFileAlt, FaCheckSquare, FaHistory, FaHashtag } from "react-icons/fa";

const Stats = () => {
    const statsData = [
        { label: "Total Documents", value: "14", icon: <FaFileAlt className="text-blue-600" />, desc: "Uploaded & processed" },
        { label: "Insights Extracted", value: "182", icon: <FaHashtag className="text-purple-600" />, desc: "Key facts extracted" },
        { label: "Actions Extracted", value: "37", icon: <FaCheckSquare className="text-green-600" />, desc: "Tasks identified" },
        { label: "Time Saved", value: "4.5 hrs", icon: <FaHistory className="text-indigo-600" />, desc: "Reading time reduced" },
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold mb-8">System Statistics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {statsData.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-md p-6 flex flex-col hover:shadow-xl transition">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</span>
                            <div className="bg-gray-50 p-3 rounded-lg text-2xl">
                                {stat.icon}
                            </div>
                        </div>
                        <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
                        <p className="text-xs text-gray-500 mt-2">{stat.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
