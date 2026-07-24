import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadPDF } from "../services/documentService";

const Upload = () => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage("Please select a PDF file");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await uploadPDF(file);

            if (response.data && response.data.filename) {
                localStorage.setItem("latest_filename", response.data.filename);
            }

            setMessage(response.message);

            setTimeout(() => {
                navigate("/insights");
            }, 1000);

        } catch (error: any) {
            console.error("Upload Error:", error);
            const errMsg = error.response?.data?.detail || error.message || "Upload failed";
            setMessage(`Upload failed: ${errMsg}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">

                <h1 className="text-3xl font-bold mb-2">
                    Upload Document
                </h1>

                <p className="text-gray-600 mb-6">
                    Upload PDF files for AI analysis
                </p>

                <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="w-full mb-4 border rounded p-2"
                />

                {file && (
                    <div className="mb-4 text-sm text-gray-700">
                        Selected: <strong>{file.name}</strong>
                    </div>
                )}

                <button
                    onClick={handleUpload}
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {loading ? "Uploading..." : "Upload PDF"}
                </button>

                {message && (
                    <div className="mt-4 text-center">
                        {message}
                    </div>
                )}

            </div>

        </div>
    );
};

export default Upload;