/** @format */

import React from "react";
import { FcGoogle } from "react-icons/fc";

const GmailConnexion = () => {
  /** @format */

  const ConnectGoogle = async () => {
    console.log("bouton clické");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/auth/google/login", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const resultat = await response.json();

      if (!response.ok) {
        throw new Error(resultat.message);
      }

      // Redirect mankany amin'ny Google
      window.location.href = resultat.url;
    } catch (error) {
      console.error("Erreur Google :", error);
    }
  };

  return (
    <div>
      <button onClick={ConnectGoogle}>
        <FcGoogle size={30} />
      </button>
    </div>
  );
};

export default GmailConnexion;
