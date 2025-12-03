import { Heart, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import logo from '../../assets/Illustrations/optimized/logo.webp';

function Footer() {
    return (
        <footer className="bg-orange-50 pt-12 pb-6 px-4">
            <div 
                className="max-w-7xl mx-auto rounded-3xl py-20 px-8 md:py-28 md:px-12 relative overflow-hidden"
                style={{
                    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85))',
                    backdropFilter: 'blur(30px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                    border: '1px solid rgba(255, 255, 255, 0.9)',
                    borderTop: '2px solid rgba(255, 255, 255, 1)',
                    borderLeft: '1.5px solid rgba(255, 255, 255, 0.95)',
                    boxShadow: `
                        0 8px 32px rgba(15, 23, 42, 0.08),
                        0 4px 16px rgba(255, 140, 0, 0.06),
                        inset 0 1px 1px rgba(255, 255, 255, 1),
                        inset 0 -1px 1px rgba(0, 0, 0, 0.03),
                        0 1px 0 rgba(255, 255, 255, 0.8)
                    `,
                }}
            >
                {/* Background Rays Effect - From Right Side */}
                <div 
                    className="absolute pointer-events-none"
                    style={{
                        filter: 'blur(35px)',
                        top: '10%',
                        right: '-5%',
                        width: '55%',
                        height: '100%',
                        opacity: 1,
                        transform: 'rotate(25deg)',
                        transformOrigin: 'top right',
                    }}
                >
                    {/* Ray 1 - Brightest */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '5%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.9) 0%, rgba(255, 140, 0, 0.4) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(12deg)',
                            transformOrigin: 'top center',
                            opacity: 1,
                        }}
                    />
                    {/* Ray 2 */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '20%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.85) 0%, rgba(255, 140, 0, 0.35) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(6deg)',
                            transformOrigin: 'top center',
                            opacity: 0.8,
                        }}
                    />
                    {/* Ray 3 */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '35%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.8) 0%, rgba(255, 140, 0, 0.3) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(0deg)',
                            transformOrigin: 'top center',
                            opacity: 0.9,
                        }}
                    />
                    {/* Ray 4 */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '50%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.85) 0%, rgba(255, 140, 0, 0.35) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(-6deg)',
                            transformOrigin: 'top center',
                            opacity: 0.85,
                        }}
                    />
                    {/* Ray 5 */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '65%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.8) 0%, rgba(255, 140, 0, 0.3) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(-12deg)',
                            transformOrigin: 'top center',
                            opacity: 0.75,
                        }}
                    />
                    {/* Ray 6 - Extra ray for fullness */}
                    <div 
                        className="absolute"
                        style={{
                            width: '12%',
                            height: '180%',
                            top: 0,
                            left: '80%',
                            background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.75) 0%, rgba(255, 140, 0, 0.25) 50%, rgba(255, 140, 0, 0) 100%)',
                            filter: 'blur(0px)',
                            transform: 'rotate(-18deg)',
                            transformOrigin: 'top center',
                            opacity: 0.7,
                        }}
                    />
                </div>

                {/* Content */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
                    {/* Left Side - Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img 
                                src={logo} 
                                alt="EduAI Logo" 
                                className="w-16 h-16 object-contain rounded-xl shadow-md" 
                            />
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                                EduAI
                            </h2>
                        </div>
                        <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-md mb-6 font-serif italic">
                            Empowering students with AI-driven learning tools to enhance understanding, 
                            boost productivity, and achieve academic excellence in the modern era.
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex gap-4">
                            <a 
                                href="#" 
                                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-orange-600 hover:border-orange-600 transition-all duration-200 hover:shadow-md"
                                aria-label="Twitter"
                                target='blank'
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a 
                                href="https://www.linkedin.com/company/edu-ai-o/" 
                                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-orange-600 hover:border-orange-600 transition-all duration-200 hover:shadow-md"
                                aria-label="LinkedIn"
                                target='blank'
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a 
                                href="https://www.instagram.com/edu.aio/?igsh=ZHUwM2ZyZTk4aWFm" 
                                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-orange-600 hover:border-orange-600 transition-all duration-200 hover:shadow-md"
                                aria-label="Instagram"
                                target='blank'
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a 
                                href="#" 
                                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-orange-600 hover:border-orange-600 transition-all duration-200 hover:shadow-md"
                                aria-label="Email"
                                target='blank'
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Right Side - Links */}
                    <div className="grid grid-cols-2 gap-8">
                        {/* Quick Links */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Links</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="/" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="/features" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a href="/about" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a href="/contact" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Resources */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-4">Resources</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Help Center
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Terms of Service
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="relative z-10 mt-12 pt-8 border-t border-slate-200">
                    <p className="text-center text-slate-600">
                        Made with <Heart className="inline w-4 h-4 text-orange-500 fill-orange-500" /> by EduAI Team © 2025
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;