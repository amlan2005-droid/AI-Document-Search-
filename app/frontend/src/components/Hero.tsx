const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-5xl font-bold mb-6">
                    AI Document Search
                </h1>

                <p className="text-xl max-w-2xl leading-8">
                    Upload PDFs, generate AI summaries, chat with documents,
                    extract important actions, and discover key insights —
                    all in one place.
                </p>

                <button
                    className="mt-10 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
                >
                    📤 Upload Document
                </button>

            </div>
        </section>
    );
};

export default Hero;