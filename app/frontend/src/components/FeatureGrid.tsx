import FeatureCard from "./FeatureCard";

const FeatureGrid = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-16">

            <h2 className="text-3xl font-bold mb-8">
                Features
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                <FeatureCard
                    icon="📄"
                    title="Document Insights"
                    description="Extract structured information from any PDF."
                />

                <FeatureCard
                    icon="📝"
                    title="Summary Generator"
                    description="Generate concise AI-powered summaries."
                />

                <FeatureCard
                    icon="💬"
                    title="Chat With Document"
                    description="Ask questions and receive contextual answers."
                />

                <FeatureCard
                    icon="✅"
                    title="Action Extractor"
                    description="Identify deadlines, tasks and important actions."
                />

            </div>

        </section>
    );
};

export default FeatureGrid;