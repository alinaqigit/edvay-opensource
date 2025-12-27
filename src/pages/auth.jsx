import React from 'react';
import AuthSection from '../components/auth/AuthSection';
import { useLayoutEffect } from 'react';


function Auth({ session, setSession }) {
    useLayoutEffect(() => {
    }, [session])

    if (session) {
        window.location.replace("https://edu-ai-lac.vercel.app/");
    } else 
    return (
        <AuthSection session={session} setSession={setSession} />
    );
}

export default Auth;
