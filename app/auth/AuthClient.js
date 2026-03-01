'use client';

import { useState, useEffect } from "react";
import AuthSection from "../../components/auth/AuthSection";
import { reVerifySession } from "../../lib/auth";

export default function AuthClient() {
    const [session, setSession] = useState(null);
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let mounted = true;

        async function verify() {
            try {
                const data = await reVerifySession();
                setSession(data);
                if (!mounted) return;

                if (data.session) {
                    window.location.replace(process.env.NEXT_PUBLIC_PORTAL_URL || 'https://edu-ai-lac.vercel.app');
                } else {
                    setStatus("unauthenticated");
                }
            } catch {
                if (!mounted) return;
                setStatus("unauthenticated");
            }
        }

        verify();

        return () => {
            mounted = false;
        };
    }, []);

    if (status === "checking") {
        return null;
    }

    return <AuthSection session={session} setSession={setSession} />;
}
