'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import RayCluster from './RayCluster';

const logo = "/images/logo.webp";

function Footer() {
    const pathname = usePathname();

    if (pathname?.startsWith('/onboarding') || pathname === '/dashboard') {
        return null;
    }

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
                <RayCluster />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img 
                                src={logo} 
                                alt="Edvay Logo" 
                                className="w-16 h-16 object-contain rounded-xl shadow-md" 
                            />
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                                Edvay
                            </h2>
                        </div>
                        <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-md mb-6 font-serif italic">
                            Empowering students with AI-driven learning tools to enhance understanding, 
                            boost productivity, and achieve academic excellence in the modern era.
                        </p>
                        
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
                                href="https://www.linkedin.com/company/edvay-edtech/" 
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

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Links</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/features" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Features
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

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

                <div className="relative z-10 mt-12 pt-8 border-t border-slate-200">
                    <p className="text-center text-slate-600">
                        Made with <Heart className="inline w-4 h-4 text-orange-500 fill-orange-500" /> by Edvay Team © 2025
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
