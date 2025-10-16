import { Sparkles, Brain, Target, Clock, Users, Globe } from 'lucide-react';

function FeatureCard({ icon: Icon, title, description }) {
    return (
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-pink-500" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );
}

function FeaturesSection() {
    const features = [
        {
            icon: Brain,
            title: "Smart Learning",
            description: "AI-powered personalized learning paths that adapt to your understanding and pace."
        },
        {
            icon: Target,
            title: "Focused Content",
            description: "Get straight to what matters with concise, relevant explanations for your topics."
        },
        {
            icon: Clock,
            title: "24/7 Support",
            description: "Study anytime with instant answers to your questions, day or night."
        },
        {
            icon: Users,
            title: "Interactive Learning",
            description: "Engage with interactive exercises and real-world examples for better understanding."
        },
        {
            icon: Sparkles,
            title: "Visual Learning",
            description: "Complex concepts simplified through visual aids and interactive diagrams."
        },
        {
            icon: Globe,
            title: "Multi-Subject Support",
            description: "From Math to Literature, get help across a wide range of subjects."
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Features that Make Learning{' '}
                        <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                            Effortless
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover how EduAI transforms your learning experience with these powerful features
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
