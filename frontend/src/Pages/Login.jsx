/** @format */

import React, { useState } from "react";
import { X } from "lucide-react";
import Button from "../Components/Button";
import usePost from "../hooks/usePost";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const { postData, data, loading, error } = usePost(
    "http://localhost:8000/api/login",
  );

  const HandleSubmit = async (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      setMessage("Veuillez remplir tous les champs");
      return;
    }

    try {
      const resultat = await postData({
        email,
        password,
      });
      setMessage(resultat.message);
      console.log(resultat);
      localStorage.setItem("token", resultat.token);
      localStorage.setItem("role", resultat.role);
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className='shadow bg-white w-full p-3 rounded mx-auto relative top-20'>
      <div className='flex justify-end'>
        <button>
          <X className='text-gray-600' />
        </button>
      </div>
      <h3 className='text-center text-blue-500 text-2xl'>Se Connecter</h3>
      <form className='flex flex-col gap-2' onSubmit={HandleSubmit}>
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
        <Button />
      </form>
      <div className='flex flex-col gap-2 my-2 text-gray-700'>
        <p>
          Si vous n'avez pas un compte ?{" "}
          <a href='/' className='text-blue-800 font-bold'>
            S'inscrire.
          </a>
        </p>
        <p>
          Vous avez oublié le mot de passe?{" "}
          <a href='/' className='text-blue-800 font-bold'>
            Mot de passe oublié
          </a>
        </p>
      </div>
      {message && <p className='text-center text-gray-600'>{message}</p>}
    </div>
  );
};

export default Login;
