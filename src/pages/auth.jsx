import React from "react";
import AuthSection from "../components/auth/AuthSection";
import { reVerifySession } from "../services/authService";
import { useState } from "react";
import { useEffect } from "react";
import { PortalUrl } from "../config/portal.url";

function Auth({ session, setSession }) {
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let mounted = true;

        async function verify() {
            try {
                const data = await reVerifySession();

                setSession(data);
                if (!mounted) return;

                if (data.session) {
                    window.location.replace(PortalUrl);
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

export default Auth;
