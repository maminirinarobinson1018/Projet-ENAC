/** @format */

import React, { useState, useEffect } from "react";
import Button from "./Button";
import { X } from "lucide-react";
import useFetch from "../hooks/useFetch";

function Details() {
  const [demandes, setDemandes] = useState([]);
  const [demande_id, setDemande_id] = useState("");
  const [datepre, setDatepre] = useState("");
  const [datetrans, setDatetrans] = useState("");
  const [designation, setDesignation] = useState("");
  const [reference, setReference] = useState("");
  const [nomF, setNomF] = useState("");
  const [telF, setTelF] = useState("");
  const [prixU, setPrixU] = useState(0);
  const [fichier, setFichier] = useState(null);
  const [message, setMessage] = useState("");

  //fetch demande

  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/demande",
  );
  useEffect(() => {
    if (data && data.result) {
      setDemandes(data.result);
      // console.log(data.result);
    }
  }, [data]);
  if (loading) {
    return <p>Chargement... </p>;
  }
  if (error) {
    return <p>{error.message}</p>;
  }

  const HandleChangeFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;
    setFichier(file);
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();

    if (
      !demande_id ||
      !datepre ||
      !datetrans ||
      !designation ||
      !reference ||
      !nomF ||
      !telF ||
      !prixU ||
      !fichier
    ) {
      setMessage(
        "Veuillez remplir tous les champs et sélectionner un fichier.",
      );
      return;
    }

    const formData = new FormData();

    formData.append("demande_id", demande_id);
    formData.append("date_preparation", datepre);
    formData.append("date_transmission", datetrans);
    formData.append("designation_materiel", designation);
    formData.append("reference", reference);
    formData.append("nom_fournisseur", nomF);
    formData.append("telephone_fournisseur", telF);
    formData.append("prix_unitaire", prixU);
    formData.append("fichier", fichier);

    try {
      const response = await fetch("http://localhost:8000/api/details", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'ajout du détail d'achat");
      }

      const resultat = await response.json();
      console.log(resultat);
      // setMessage(resultat.message);
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className='shadow bg-white lg:w-1/2 rounded mx-auto relative top-3'>
      <div className='flex justify-end p-2'>
        <button onClick={() => setShow(!show)}>
          <X className='text-gray-600' />
        </button>
      </div>
      <h3 className='text-blue-500 text-2xl text-center py-1'>
        Ajouter un détail d'achat
      </h3>
      <form className='flex flex-col gap-2 p-3' onSubmit={HandleSubmit}>
        <label className='text-gray-600'>Sélectionner un démande</label>
        <select
          className='border border-gray-300 p-2 rounded'
          value={demande_id}
          onChange={(e) => setDemande_id(e.target.value)}
        >
          <option value='' disabled>
            --choisir un demande--
          </option>
          {demandes.map((demande) => (
            <option key={demande.id} value={demande.id}>
              Désignation: {demande.designation} - Quantité: {demande.quantite}
            </option>
          ))}
        </select>
        <div className='flex w-full gap-2'>
          <div>
            <label className='text-gray-600'>Date de préparation</label>
            <input
              type='date'
              className='border border-gray-300 p-2 rounded w-full text-gray-600'
              value={datepre}
              onChange={(e) => setDatepre(e.target.value)}
            />
          </div>
          <div>
            <label className='text-gray-600'>Date de transmission</label>
            <input
              type='date'
              className='border border-gray-300 p-2 rounded w-full text-gray-600'
              value={datetrans}
              onChange={(e) => setDatetrans(e.target.value)}
            />
          </div>
        </div>
        <label className='text-gray-600'>Désignation</label>
        <input
          type='text'
          className='border border-gray-300 p-2 rounded'
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        />

        <label className='text-gray-600'>Réference</label>
        <input
          type='text'
          className='border border-gray-300 p-2 rounded w-full'
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />

        <div className='flex gap-2'>
          <div>
            <label className='text-gray-600'>Nom fournisseur</label>
            <input
              type='text'
              className='border border-gray-300 p-2 rounded w-full'
              value={nomF}
              onChange={(e) => setNomF(e.target.value)}
            />
          </div>
          <div>
            <label className='text-gray-600'>Télephone fournisseur</label>
            <input
              type='text'
              className='border border-gray-300 p-2 rounded w-full'
              value={telF}
              onChange={(e) => setTelF(e.target.value)}
            />
          </div>
        </div>
        <div className='flex gap-2'>
          <div>
            <label className='text-gray-600'>Prix Unitaire</label>
            <input
              type='number'
              className='border border-gray-300 p-2 rounded max-w-full'
              value={prixU}
              onChange={(e) => setPrixU(e.target.value)}
            />
          </div>
          <div>
            <label className='text-gray-600'>Séléctionner un fichier</label>
            <input
              type='file'
              className='border border-gray-300 p-2 rounded w-full text-gray-600'
              onChange={HandleChangeFile}
            />
          </div>
        </div>
        <Button />
      </form>
      {message && <p className='text-gray-700 text-center'>{message}</p>}
    </div>
  );
}

export default Details;
