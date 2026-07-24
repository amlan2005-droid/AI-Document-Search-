type Props = {
    title: string;
    description: string;
    icon: string;
};

const FeatureCard = ({ title, description, icon }: Props) => {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6">

            <div className="text-4xl mb-4">
                {icon}
            </div>

            <h3 className="text-xl font-bold">
                {title}
            </h3>

            <p className="text-gray-600 mt-3">
                {description}
            </p>

            <button className="mt-5 text-blue-600 font-semibold">
                Open →
            </button>

        </div>
    );
};

export default FeatureCard;