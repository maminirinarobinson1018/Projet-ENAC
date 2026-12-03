/** @format */

import React, { useState } from "react";
import { X } from "lucide-react";
import Button from "../Components/Button";
import useFetch from "../hooks/useFetch";
import usePost from "../hooks/usePost";

function Register() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [departement, setDepartement] = useState("");
  const [message, setMessage] = useState("");

  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/departement",
  );

  const {
    postData,
    data: registerData,
    loading: registerLoading,
    error: registerError,
  } = usePost("http://localhost:8000/api/register");

  if (loading) {
    return <p className='text-center text-gray-600'>Chargement...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const HandleSubmit = async (e) => {
    e.preventDefault();

    if (!nom || !prenom || !email || !password || !departement) {
      setMessage("Veuillez remplir tous les champs");
      return;
    }

    try {
      const resultat = await postData({
        nom,
        prenom,
        email,
        password,
        departement_id: departement,
      });

      setMessage(resultat.message);
      setNom("");
      setPrenom("");
      setEmail("");
      setPassword("");
      setDepartement("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className='shadow bg-white w-1/2 p-3 rounded mx-auto relative top-10'>
      <div className='flex justify-end'>
        <button>
          <X className='text-gray-600' />
        </button>
      </div>
      <h3 className='text-center text-blue-500 text-2xl'>Inscription</h3>
      <form className='flex flex-col gap-2' onSubmit={HandleSubmit}>
        <label className='text-gray-600 font-medium text-lg'>Nom</label>
        <input
          type='text'
          className='border border-gray-300 p-2 rounded'
          placeholder='Entrez votre nom...'
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <label className='text-gray-600 font-medium text-lg'>Prénom </label>
        <input
          type='text'
          className='border border-gray-300 p-2 rounded'
          placeholder='Entrez votre prénom...'
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
        />
        <label className='text-gray-600 font-medium text-lg'>
          Addresse email
        </label>
        <input
          type='email'
          className='border border-gray-300 p-2 rounded'
          placeholder='Entrez votre addresse email...'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className='text-gray-600 font-medium text-lg'>
          Mot de passe
        </label>
        <input
          type='password'
          className='border border-gray-300 p-2 rounded'
          placeholder='Mot de passe au moins 8 caractères...'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select
          className='border border-gray-300 p-2 rounded'
          value={departement}
          onChange={(e) => setDepartement(e.target.value)}
        >
          <option value='' disabled>
            --Sélectionnez un département--
          </option>
          {data.resultat.map((d) => (
            <option value={d.id} key={d.id}>
              {d.nom_departements}{" "}
            </option>
          ))}
        </select>
        <Button />
        <a href='' className='text-center'>
          Se connecter
        </a>
        <a href='' className='text-center'>
          Mot de passe oublié
        </a>
      </form>
      {message && <p className='text-center text-gray-600'>{message}</p>}
    </div>
  );
}

export default Register;
