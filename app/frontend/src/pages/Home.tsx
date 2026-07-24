import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";
import RecentDocuments from "../components/RecentDocuments";
import Stats from "../components/Stats";

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-100">

            {/* Hero Section */}
            <Hero />

            {/* Feature Cards */}
            <FeatureGrid />

            {/* Recent Documents */}
            <RecentDocuments />

            {/* Statistics */}
            <Stats />

        </div>
    );
};

export default Home;