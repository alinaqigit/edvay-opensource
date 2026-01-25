import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense, useState, useLayoutEffect } from 'react';
import Layout from './components/layout/Layout';
import { getCurrentSession, getCurrentUser } from './services/authService';

// Lazy load route components for better initial load performance
const Home = lazy(() => import('./pages/home'));
const About = lazy(() => import('./pages/about'));
const Features = lazy(() => import('./pages/features'));
const Contact = lazy(() => import('./pages/contact'));

// Simple loading component
function LoadingFallback() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-pink-50">
            <div className="text-center">
                <div className="inline-block w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                <p className="mt-4 text-slate-600 font-medium">Loading...</p>
            </div>
        </div>
    );
}

function App() {
    const [session, setSession] = useState({ user: null, session: null });

    useLayoutEffect(() => {
        const func = async () => {
            const data = await getCurrentSession();
            const user = await getCurrentUser();
            setSession({ session: data, user });
        };
        func();
    }, []);
    
    return (
        <Router>
            <Layout>
                <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/features" element={<Features />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </Suspense>
            </Layout>
        </Router>
    );
}

export default App;
