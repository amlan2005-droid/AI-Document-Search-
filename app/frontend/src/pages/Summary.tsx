import { useEffect, useRef, useState } from "react";
import { analyzeDocument } from "../services/api";

const Summary = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchInitiated = useRef(false);

    const fetchSummary = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await analyzeDocument();

            setData(response);
        } catch (err: any) {
            setError(
                err?.response?.data?.detail ||
                "Failed to analyze document."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (fetchInitiated.current) return;

        fetchInitiated.current = true;
        fetchSummary();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">
                    Generating Summary...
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
                        onClick={fetchSummary}
                        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-4xl font-bold">
                            📝 Summary Generator
                        </h1>

                        <p className="text-gray-500 mt-2">
                            AI generated summary of your uploaded document.
                        </p>
                    </div>

                    <button
                        onClick={fetchSummary}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                    >
                        Regenerate
                    </button>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold">Document Type</h3>
                        <p className="text-2xl mt-3">
                            {data?.classification?.document_type || "Unknown"}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold">Organization</h3>
                        <p className="text-2xl mt-3">
                            {data?.entities?.organization || "Unknown"}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold">Summary Length</h3>
                        <p className="text-2xl mt-3">
                            {data?.summary?.word_count || 0} Words
                        </p>
                    </div>

                </div>

                <div className="bg-white rounded-xl shadow">

                    <div className="border-b p-5">
                        <h2 className="text-2xl font-semibold">
                            AI Generated Summary
                        </h2>
                    </div>

                    <div className="p-6 leading-8">
                        <p>{data?.summary?.summary}</p>
                    </div>

                </div>

                {data?.summary?.key_points && data?.summary?.key_points.length > 0 && (
                    <div className="bg-white rounded-xl shadow mt-6">

                        <div className="border-b p-5">
                            <h2 className="text-2xl font-semibold">
                                Key Points
                            </h2>
                        </div>

                        <ul className="p-6 list-disc pl-10 space-y-3">
                            {data?.summary?.key_points?.map(
                                (point: string, index: number) => (
                                    <li key={index}>{point}</li>
                                )
                            )}
                        </ul>

                    </div>
                )}

            </div>
        </div>
    );
};

export default Summary;