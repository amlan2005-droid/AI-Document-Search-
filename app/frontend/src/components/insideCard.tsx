import React from "react";

interface InsightCardProps {
    title: string;
    content: string;
}

const InsightCard: React.FC<InsightCardProps> = ({
    title,
    content,
}) => {
    return (
        <div className="bg-white shadow-md rounded-xl p-5">

            <h3 className="text-lg font-bold mb-2">
                {title}
            </h3>

            <p className="text-gray-700 whitespace-pre-wrap">
                {content}
            </p>

        </div>
    );
};

export default InsightCard;