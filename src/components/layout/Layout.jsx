import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';

// Register plugin once at module level
gsap.registerPlugin(ScrollTrigger);

function Layout({ children }) {
    const location = useLocation();

    useEffect(() => {
        // Scroll to top on route change
        window.scrollTo(0, 0);
        
        // Refresh ScrollTrigger after route change
        const timeoutId = setTimeout(() => {
            try {
                ScrollTrigger.refresh();
            } catch (e) {
                // Ignore ScrollTrigger errors
            }
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [location.pathname]);

    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="">
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default Layout;