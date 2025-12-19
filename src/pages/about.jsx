import React from 'react';

function About() {
    return (
        <div className="min-h-screen pt-24 bg-gradient-to-br from-pink-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
                        About <span className="text-orange-600">Edvay</span>
                    </h1>
                    <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                        Empowering education through artificial intelligence.
                    </p>
                </div>
                
                <div className="mt-16">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {/* Vision */}
                        <div className="rounded-xl bg-white/50 backdrop-blur-sm p-6 shadow-sm border border-white/60">
                            <h3 className="text-lg font-semibold text-gray-900">Our Vision</h3>
                            <p className="mt-2 text-gray-600">
                                To revolutionize education by making personalized learning accessible to everyone through AI.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="rounded-xl bg-white/50 backdrop-blur-sm p-6 shadow-sm border border-white/60">
                            <h3 className="text-lg font-semibold text-gray-900">Our Mission</h3>
                            <p className="mt-2 text-gray-600">
                                Creating intelligent educational tools that adapt to each student's unique learning style.
                            </p>
                        </div>

                        {/* Values */}
                        <div className="rounded-xl bg-white/50 backdrop-blur-sm p-6 shadow-sm border border-white/60">
                            <h3 className="text-lg font-semibold text-gray-900">Our Values</h3>
                            <p className="mt-2 text-gray-600">
                                Innovation, accessibility, and personalization in education technology.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;