import React from 'react';

function Features() {
    const features = [
        {
            title: "AI-Powered Learning",
            description: "Personalized learning paths adapted to your unique style and pace.",
            icon: "🧠"
        },
        {
            title: "Interactive Content",
            description: "Engaging multimedia content that makes learning fun and effective.",
            icon: "🎯"
        },
        {
            title: "Progress Tracking",
            description: "Detailed insights into your learning journey with real-time analytics.",
            icon: "📈"
        },
        {
            title: "Expert Support",
            description: "24/7 access to AI tutors and learning resources.",
            icon: "🤝"
        },
        {
            title: "Collaborative Learning",
            description: "Connect with peers and share knowledge in our learning community.",
            icon: "👥"
        },
        {
            title: "Mobile Learning",
            description: "Learn anywhere, anytime with our mobile-friendly platform.",
            icon: "📱"
        }
    ];

    return (
        <div className="min-h-screen pt-24 bg-gradient-to-br from-pink-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
                        Our <span className="text-orange-600">Features</span>
                    </h1>
                    <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                        Discover the tools that make learning smarter and more effective.
                    </p>
                </div>

                <div className="mt-16">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <div 
                                key={index}
                                className="rounded-xl bg-white/50 backdrop-blur-sm p-6 shadow-sm border border-white/60
                                          transform transition-all duration-300 hover:scale-105 hover:shadow-md"
                            >
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                                <p className="mt-2 text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Features;