import { useState } from "react";
import ConfirmEmail from "../components/confirmEmail/ConfirmEmail";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const emailConfirmation = ({session}) => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let mounted = true;

    async function verify() {
      try {

        if (session.user && !session.session) {
          setStatus("success");
        } else {
          setStatus("redirect");
        }
      } catch {
        if (!mounted) return;
        setStatus("redirect");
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

  if (status === "redirect") {
    navigate("/");
  }

  return (
    <div>
      <ConfirmEmail />
    </div>
  );
};

export default emailConfirmation;
