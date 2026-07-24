import { useEffect, useState } from "react";
import { FaFilePdf, FaRegClock } from "react-icons/fa";

const RecentDocuments = () => {
    const [latestFile, setLatestFile] = useState<string | null>(null);

    useEffect(() => {
        const file = localStorage.getItem("latest_filename");
        if (file) {
            setLatestFile(file);
        }
    }, []);

    const documents = [
        ...(latestFile ? [{ name: latestFile, date: "Just now", status: "Analyzed" }] : []),
        { name: "AlgoUniversity_Placement_Notice.pdf", date: "2 hours ago", status: "Analyzed" },
        { name: "GenAI_Engineer_Syllabus.pdf", date: "1 day ago", status: "Analyzed" },
        { name: "Company_Benefits_Guide.pdf", date: "3 days ago", status: "Analyzed" },
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-10">
            <h2 className="text-3xl font-bold mb-8">Recent Documents</h2>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {documents.map((doc, idx) => (
                        <div key={idx} className="p-6 flex items-center justify-between hover:bg-gray-50 transition">
                            <div className="flex items-center gap-4">
                                <div className="text-red-500 bg-red-50 p-3 rounded-lg">
                                    <FaFilePdf size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">{doc.name}</h4>
                                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                        <FaRegClock size={12} />
                                        <span>{doc.date}</span>
                                    </div>
                                </div>
                            </div>
                            <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                                {doc.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecentDocuments;
