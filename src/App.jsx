import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/home';
import About from './pages/about';
import Features from './pages/features';
import Contact from './pages/contact';
import Auth from './pages/auth';
import { useState } from 'react';
import { getCurrentSession } from "./services/authService";
import { useLayoutEffect } from "react";

function App() {
    const [session, setSession] = useState(null)

    useLayoutEffect(() => {
        const func = async () => {
            const UserData = await getCurrentSession();
            setSession(UserData.data.session);
            console.log("Current session:", UserData.data.session);
        };

        func();
    }, []);
    
    return (
        <Router>
            <Routes>
                <Route path="/auth" element={<Auth session={session} setSession={setSession} />} />
                <Route
                    path="/*"
                    element={
                        <Layout>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/about" element={<About />} />
                                <Route path="/features" element={<Features />} />
                                <Route path="/contact" element={<Contact />} />
                            </Routes>
                        </Layout>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;