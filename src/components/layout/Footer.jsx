import { Heart } from 'lucide-react';

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="flex items-center justify-center gap-2 text-lg">
                    Made with <Heart className="text-pink-500 fill-pink-500" size={20} /> by the EduAI Team
                </p>
                <p className="mt-2 text-gray-400">
                    Empowering students to learn smarter, not harder.
                </p>
                <div className="mt-6 flex justify-center gap-8">
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        Privacy Policy
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        Terms
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;