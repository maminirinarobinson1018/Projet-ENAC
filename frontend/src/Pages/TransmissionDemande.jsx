/** @format */

import React, { useState } from "react";
import useFetch from "../hooks/useFetch";

function TransmissionDemande() {
  const [demandeId, setDemandeId] = useState("");
  const [date, setDate] = useState("");
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [texto, setTexto] = useState("");

  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/demande/attente",
  );

  const demandes = data?.resultat || [];

  const HandleChange = (e) => {
    const fichiers = Array.from(e.target.files);
    setFiles(fichiers);
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();

    if (!demandeId || !date || !files.length === 0 || !message.trim()) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    const formData = new FormData();

    formData.append("date_envoi", date);
    formData.append("message", message);
    formData.append("demande_id", demandeId);

    files.forEach((fichier) => {
      formData.append("fichier", fichier);
    });

    try {
      const response = await fetch("http://localhost:8000/api/envoyer", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });
      const resultat = await response.json();

      console.log(resultat);

      if (!response.ok) {
        setTexto(resultat.message);
        return;
      }

      setTexto(resultat.message);
      setDate("");
      setMessage("");
      setFiles([]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='shadow lg:w-1/2 w-full bg-white p-3 rounded mx-auto relative top-5'>
      <h3 className='text-center text-blue-500 text-2xl my-5'>
        Transmission de demande d'achat
      </h3>
      <form className='flex flex-col gap-3' onSubmit={HandleSubmit}>
        <label>Sélectionner un demande achat</label>
        <select
          className='border border-gray-300 p-2 rounded'
          value={demandeId}
          onChange={(e) => setDemandeId(e.target.value)}
        >
          <option value='' disabled>
            --Choisir un demande--
          </option>
          {demandes.map((demande) => (
            <option value={demande.id} key={demande.id}>
              N°{demande.id} - {demande.nom_departements}{" "}
            </option>
          ))}
        </select>
        <label>Date de l'envoi</label>
        <input
          type='date'
          className='border border-gray-300 p-2 rounded'
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <label>Choisir un fichier</label>
        <input
          type='file'
          multiple
          className='border border-gray-300 p-2 rounded'
          onChange={HandleChange}
        />
        <label>Message</label>
        <textarea
          className='border border-gray-300 p-2 rounded'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button className='text-white bg-blue-500 p-2 rounded'>
          Envoyer un validation
        </button>
      </form>
      {texto && (
        <p className='text-center text-gray-700 font-semibold'>{texto}</p>
      )}
    </div>
  );
}

export default TransmissionDemande;
