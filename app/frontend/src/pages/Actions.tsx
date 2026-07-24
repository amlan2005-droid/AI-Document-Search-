import { useEffect, useRef, useState } from "react";
import { analyzeDocument } from "../services/api";

const Actions = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchInitiated = useRef(false);

    const fetchActions = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await analyzeDocument();
            setData(response);
        } catch (err: any) {
            setError(
                err?.response?.data?.detail ||
                "Failed to extract actions."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (fetchInitiated.current) return;
        fetchInitiated.current = true;
        fetchActions();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">
                    Extracting Actions...
                </h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="bg-red-100 border border-red-300 rounded-lg p-6">
                    <h2 className="text-xl font-bold text-red-700">
                        {error}
                    </h2>
                    <button
                        onClick={fetchActions}
                        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const actionsList = data?.actions?.actions || [];
    const deadlinesList = data?.actions?.deadlines || [];

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-800">
                            ✅ Action Extractor
                        </h1>
                        <p className="text-slate-500 mt-2">
                            AI automatically extracts important tasks, deadlines and next steps from your document.
                        </p>
                    </div>

                    <button
                        onClick={fetchActions}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
                    >
                        Refresh
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-700">
                            📋 Total Actions
                        </h2>
                        <p className="text-4xl font-bold mt-3 text-blue-600">
                            {actionsList.length}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-700">
                            📅 Upcoming Deadlines
                        </h2>
                        <p className="text-4xl font-bold mt-3 text-green-600">
                            {deadlinesList.length}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-700">
                            📄 Document Type
                        </h2>
                        <p className="text-2xl font-bold mt-3 text-indigo-600">
                            {data?.classification?.document_type || "Unknown"}
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Extracted Actions */}
                    <div className="bg-white rounded-xl shadow lg:col-span-2">
                        <div className="border-b p-5">
                            <h2 className="text-2xl font-semibold">
                                Extracted Tasks
                            </h2>
                        </div>

                        <div className="divide-y">
                            {actionsList.length > 0 ? (
                                actionsList.map((action: string, index: number) => (
                                    <div key={index} className="p-5 flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <h3 className="font-semibold text-lg text-slate-800">
                                            {action}
                                        </h3>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-slate-500">
                                    No action items found in this document.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Deadlines list */}
                    <div className="bg-white rounded-xl shadow">
                        <div className="border-b p-5">
                            <h2 className="text-2xl font-semibold">
                                Deadlines & Dates
                            </h2>
                        </div>

                        <div className="p-5">
                            {deadlinesList.length > 0 ? (
                                <ul className="space-y-4">
                                    {deadlinesList.map((deadline: string, index: number) => (
                                        <li key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                                            <span className="text-xl">📅</span>
                                            <p className="font-medium text-slate-700">{deadline}</p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="text-center text-slate-500 py-4">
                                    No upcoming deadlines extracted.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Actions;