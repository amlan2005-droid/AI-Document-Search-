import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaFileAlt } from "react-icons/fa";

import { getDocumentInsights } from "../services/documentService";

import SummaryCard from "../components/SummaryCard";
import ActionsCard from "../components/ActionCard";
import SkillsCard from "../components/SkillsCard";
import EligibilityCard from "../components/EligibilityCard";
import DatesCard from "../components/DatesCard";
import SalaryCard from "../components/SalaryCard";
import UrgencyBadge from "../components/UrgencyBadge";

const Insights = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fetchInitiated = useRef(false);

    const fetchInsights = async () => {
        // Prevent concurrent calls
        if (loading) return;

        setLoading(true);
        setError(null);
        try {
            const response = await getDocumentInsights();
            setData(response);
        } catch (err: any) {
            console.error("Failed to fetch insights:", err);
            const status = err.response?.status;
            const detail = err.response?.data?.detail;
            
            if (status === 429 || (detail && (detail.includes("429") || detail.includes("Quota exceeded") || detail.includes("RESOURCE_EXHAUSTED")))) {
                setError("AI quota exhausted. Please try again later.");
            } else {
                setError(detail || "An unexpected error occurred while analyzing the document.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (fetchInitiated.current) return;
        fetchInitiated.current = true;
        fetchInsights();
    }, []);

    if (loading || (!data && !error)) {
        return (
            <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
                <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-sm w-full border border-gray-100 animate-pulse">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                    <h2 className="text-xl font-semibold text-gray-800">Analyzing Document</h2>
                    <p className="text-gray-500 text-sm mt-2 text-center">
                        Our AI is reading your document and generating structured insights...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-red-100 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaExclamationTriangle size={30} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Failed</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={fetchInsights}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg"
                        >
                            Try Again
                        </button>
                        <Link
                            to="/"
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-2.5 rounded-xl transition duration-200"
                        >
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            
            {/* Navigation back */}
            <div className="mb-6">
                <Link to="/" className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition inline-flex items-center gap-1">
                    ← Back to Dashboard
                </Link>
            </div>

            {data?.document_type === "Unknown" && (
                <div className="bg-yellow-100 border border-yellow-300 p-4 rounded text-yellow-800 mb-6">
                    AI service is temporarily unavailable. Please try again later.
                </div>
            )}

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl shadow-xl p-8 mb-8 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                    <FaFileAlt size={200} />
                </div>
                
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                        <span className="bg-blue-600/50 text-blue-100 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-blue-400/20">
                            📄 {data?.document_type || "Document"}
                        </span>
                        
                        <h1 className="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight">
                            {data?.role && data?.role !== "Not Mentioned" ? data.role : "Document Analysis"}
                        </h1>
                        
                        <div className="flex flex-wrap items-center gap-y-2 gap-x-6 mt-4 text-blue-100 text-sm">
                            {data?.company_name && data?.company_name !== "Not Mentioned" && (
                                <div className="flex items-center gap-2">
                                    <strong className="text-white opacity-70">Company:</strong>
                                    <span className="font-semibold">{data.company_name}</span>
                                </div>
                            )}
                            {data?.job_location && data?.job_location !== "Not Mentioned" && (
                                <div className="flex items-center gap-2">
                                    <strong className="text-white opacity-70">Location:</strong>
                                    <span className="font-semibold">{data.job_location}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-2">
                        <span className="text-xs text-blue-200 font-semibold uppercase tracking-wider">Urgency Level</span>
                        <UrgencyBadge urgency={data?.urgency} />
                    </div>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="md:col-span-2">
                    <SummaryCard summary={data?.summary} />
                </div>

                {data?.actions?.length > 0 && (
                    <ActionsCard actions={data.actions} />
                )}

                {data?.document_type !== "Unknown" && (
                    <SalaryCard salary={data?.salary} />
                )}

                {data?.required_skills?.length > 0 && (
                    <SkillsCard skills={data.required_skills} />
                )}

                {data?.important_dates?.length > 0 && (
                    <DatesCard dates={data.important_dates} />
                )}

                {data?.document_type !== "Unknown" && (
                    <div className="md:col-span-2">
                        <EligibilityCard eligibility={data?.eligibility} />
                    </div>
                )}

            </div>

        </div>
    );
};

export default Insights;