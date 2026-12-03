/** @format */

import React from "react";
import { useState, useEffect } from "react";
import Departements from "../Components/Departements";
import { Plus } from "lucide-react";

const ListDepartements = () => {
  const [departements, setDepartements] = useState([]);
  const [show, setShow] = useState(false);

  const AfficherDepartement = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/departement");
      const data = await response.json();

      console.log(data.resultat);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des départements");
      }

      setDepartements(data.resultat);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    AfficherDepartement();
  }, []);

  return (
    <div>
      {departements.length <= 0 ?
        <p className='text-gray-700 text-center text-lg'>
          Aucune département...
        </p>
      : <table className='w-1/2'>
          <thead>
            <tr>
              <th className='border border-gray-200 p-2'>ID</th>
              <th className='border border-gray-200 p-2'>
                Nom de départements
              </th>
            </tr>
          </thead>
          <tbody>
            {departements.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.nom_departements} </td>
              </tr>
            ))}
          </tbody>
        </table>
      }
      <div className='flex flex-col justify-center items-center mt-6 gap-4'>
        <button
          className='bg-blue-500 text-white p-2 rounded flex gap-2 '
          onClick={() => setShow(!show)}
        >
          <Plus />
          Ajouter un département
        </button>

        {/* Fond sombre */}
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
            show ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          {/* Style an'ny ambadika */}
          <div className='absolute inset-0 bg-black/40 backdrop-blur-sm'></div>

          {/* Style an'ny modal */}
          <div
            className={`relative z-10 transition-transform duration-300 w-3/5 flex flex-col justify-center items-center ${
              show ? "scale-100" : "scale-95"
            }`}
          >
            <Departements show={show} setShow={setShow} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListDepartements;
