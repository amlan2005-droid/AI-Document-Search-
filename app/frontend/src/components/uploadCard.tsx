import React from "react";

interface UploadCardProps {
    title: string;
    description: string;
}

const UploadCard: React.FC<UploadCardProps> = ({
    title,
    description,
}) => {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-2">
                {title}
            </h2>

            <p className="text-gray-600 mb-4">
                {description}
            </p>

            <input
                type="file"
                accept=".pdf"
                className="border p-2 rounded w-full"
            />

        </div>
    );
};

export default UploadCard;