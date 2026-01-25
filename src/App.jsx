import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/home';
import About from './pages/about';
import Features from './pages/features';
import Contact from './pages/contact';
import Auth from './pages/auth';
import { useState } from 'react';
import { getCurrentSession, getCurrentUser } from "./services/authService";
import { useLayoutEffect } from "react";
import EmailConfirmation from './pages/emailConfirmation';

function App() {
    const [session, setSession] = useState({user: null, session: null});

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
                                <Route path='/email-confirmation' element={<EmailConfirmation session={session} setSession={setSession} />} />
                            </Routes>
                        </Layout>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;