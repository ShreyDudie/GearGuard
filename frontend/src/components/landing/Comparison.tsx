export const Comparison: React.FC = () => {
    return (
        <section className="bg-stone-50 py-24 border-t-2 border-black" style={{
            backgroundImage: `
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
      `,
            backgroundSize: '20px 20px'
        }}>
            <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
                <h2 className="text-5xl font-black text-gray-900 text-center mb-12">Why switch to CleanSpot?</h2>

                <div className="bg-white rounded-3xl border-4 border-black shadow-brutal-lg overflow-hidden">
                    <div className="grid grid-cols-3">
                        <div className="bg-black text-white p-6 border-r-4 border-black">
                            <h3 className="text-xl font-black">Feature</h3>
                        </div>
                        <div className="bg-orange-500 text-white p-6 border-r-4 border-black">
                            <h3 className="text-xl font-black">Manual Spreadsheets</h3>
                        </div>
                        <div className="bg-yellow-300 p-6">
                            <h3 className="text-xl font-black text-gray-900">CleanSpot</h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 border-t-4 border-black">
                        <div className="p-6 border-r-4 border-black bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">Reporting</p>
                        </div>
                        <div className="p-6 border-r-4 border-black">
                            <p className="text-lg text-gray-700">Paper or Excel reports</p>
                        </div>
                        <div className="p-6 bg-yellow-50">
                            <p className="text-lg font-bold text-gray-900">Unified waste reports with images and location</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 border-t-4 border-black">
                        <div className="p-6 border-r-4 border-black bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">Speed</p>
                        </div>
                        <div className="p-6 border-r-4 border-black">
                            <p className="text-lg text-gray-700">Slow assignment and follow-up</p>
                        </div>
                        <div className="p-6 bg-yellow-50">
                            <p className="text-lg font-bold text-gray-900">Auto team routing for faster cleanup</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 border-t-4 border-black">
                        <div className="p-6 border-r-4 border-black bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">Downtime</p>
                        </div>
                        <div className="p-6 border-r-4 border-black">
                            <p className="text-lg text-gray-700">Reactive only</p>
                        </div>
                        <div className="p-6 bg-yellow-50">
                            <p className="text-lg font-bold text-gray-900">Preventive scheduling for routine cleanups</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 border-t-4 border-black">
                        <div className="p-6 border-r-4 border-black bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">Visibility</p>
                        </div>
                        <div className="p-6 border-r-4 border-black">
                            <p className="text-lg text-gray-700">Scattered updates</p>
                        </div>
                        <div className="p-6 bg-yellow-50">
                            <p className="text-lg font-bold text-gray-900">Kanban + Calendar + Map + Reports for full tracking</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Comparison;
