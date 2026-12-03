/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";

function Validation() {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/transmettre",
  );

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  console.log("Résultat: ", data.resultat.resultat);

  return (
    <div>
      {data.resultat.resultat.map((result, index) => (
        <div key={index}>
          <p>Date de l'envoi: {result.date_envoi}</p>
          <p>Message: {result.message}</p>
          <p>Nom départements: {result.nom_departements}</p>
          <a
            href={`http://localhost:8000/uploads/${result.nom_fichier}`}
            target='_blank'
            rel='noopener noreferrer'
          >
            {result.nom_fichier}
          </a>
        </div>
      ))}
    </div>
  );
}

export default Validation;
