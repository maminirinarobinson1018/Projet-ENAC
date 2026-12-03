/** @format */
import React from "react";
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import usePost from "../hooks/usePost";
import { ShoppingCart, Plus, Send, Trash } from "lucide-react";

const Demandes = () => {
  //etat
  const [paniers, setPaniers] = useState([]);
  const [form, setForm] = useState({
    date_demande: "",
    departement_id: "",
  });

  const [materiel, setMateriel] = useState({
    designation: "",
    quantite: "",
    motif: "",
  });
  const [message, setMessage] = useState("");

  const HandleChangeDemande = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };
  const HandleChangeMateriel = (e) => {
    const { name, value } = e.target;

    setMateriel({
      ...materiel,
      [name]: value,
    });
  };

  const AjoutPaniers = () => {
    if (!materiel.designation || !materiel.quantite || !materiel.motif)
      return alert("Veuillez remplir tous les champs du matériel");

    setPaniers([...paniers, materiel]);

    setMateriel({
      designation: "",
      quantite: "",
      motif: "",
    });
  };

  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/departement",
  );

  const { postData, postLoading, postError } = usePost(
    "http://localhost:8000/api/demande",
  );

  const HandleSubmit = async (e) => {
    e.preventDefault();
    if (paniers.length === 0)
      return alert("Veuillez ajouter au moins un matériel dans le panier");

    try {
      const resultat = await postData({
        date_demande: form.date_demande,
        departement_id: form.departement_id,
        details: paniers,
      });

      console.log(resultat);

      alert(resultat.message);

      setForm({
        date_demande: "",
        departement_id: "",
      });

      setPaniers([]);
      console.log(resultat);
    } catch (error) {
      console.log(error);
    }
  };

  const SupprimerUnPanier = (index) => {
    setPaniers(paniers.filter((_, i) => i !== index));
  };

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div className='shadow bg-white w-full lg:w-5/7 mx-auto relative top-5 '>
      <div className='flex items-center gap-2 bg-blue-500 text-white rounded w-full shadow-lg mx-auto p-4'>
        <ShoppingCart />
        <h3 className='font-bold text-lg'>Nouvelle demande d'achat matériel</h3>
      </div>
      <div className='mx-3 my-5'>
        <form action=''>
          <div className='flex flex-col lg:flex-row gap-2 w-full'>
            <div className='w-full lg:w-1/2 flex flex-col gap-2'>
              <label className='text-gray-600'>Date demande</label>
              <input
                type='date'
                className='border border-gray-300 p-2 rounded w-full'
                name='date_demande'
                value={form.date_demande}
                onChange={HandleChangeDemande}
              />
            </div>
            <div className='flex flex-col gap-2 w-full lg:w-1/2'>
              <label className='text-gray-600'>Séléctionner département</label>
              <select
                className='border border-gray-300 p-2 rounded w-full'
                name='departement_id'
                value={form.departement_id}
                onChange={HandleChangeDemande}
              >
                <option value='' disabled>
                  --Sélectionner un département--
                </option>
                {data.resultat.map((d) => (
                  <option value={d.id} key={d.id}>
                    {d.nom_departements}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className='bg-gray-100 my-3 p-4 rounded'>
            <div>
              <h3 className='text-blue-500 font-semibold text-2xl'>
                Ajouter un matériel
              </h3>
            </div>
            <div className='flex lg:flex-row flex-col gap-2 my-2'>
              <div>
                <label className='text-gray-600'>Désignation</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 rounded w-full'
                  name='designation'
                  value={materiel.designation}
                  onChange={HandleChangeMateriel}
                />
              </div>
              <div>
                <label className='text-gray-600'>Quantité</label>
                <input
                  type='number'
                  className='border border-gray-300 p-2 rounded w-full'
                  name='quantite'
                  value={materiel.quantite}
                  onChange={HandleChangeMateriel}
                />
              </div>
              <div>
                <label className='text-gray-600'>Motif</label>
                <textarea
                  className='border border-gray-300 p-2 rounded w-full'
                  name='motif'
                  value={materiel.motif}
                  onChange={HandleChangeMateriel}
                ></textarea>
              </div>
            </div>
          </div>
          <button
            type='button'
            className='flex gap-2 text-white bg-blue-500 p-2 rounded'
            onClick={AjoutPaniers}
          >
            <Plus />
            Ajouter au panier
          </button>
        </form>
      </div>
      <div>
        <div className='flex items-center gap-2 rounded font-bold text-2xl w-full mx-15 text-[#1ad361] '>
          <ShoppingCart />
          <h3>Panier</h3>
          {"("}
          {paniers.length}
          {")"}
        </div>
        <table className='table-auto border-collapse border border-gray-300 w-6/7 mx-auto my-5'>
          <thead>
            <tr className='bg-gray-200'>
              <th>#</th>
              <th className='border border-gray-300 p-2 text-gray-600'>
                Désignation
              </th>
              <th className='border border-gray-300 p-2 text-gray-600'>
                Quantité
              </th>
              <th className='border border-gray-300 p-2 text-gray-600'>
                Motif
              </th>
              <th className='border border-gray-300 p-2 text-gray-600'>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {paniers.length <= 0 ?
              <tr className='text-center'>
                <td
                  colSpan={5}
                  className='border border-gray-300 p-2 text-gray-600'
                >
                  Aucun matériel dans le panier
                </td>
              </tr>
            : paniers.map((item, index) => (
                <tr key={index}>
                  <td>#</td>
                  <td className='border border-gray-300 p-2'>
                    {item.designation}
                  </td>
                  <td className='border border-gray-300 p-2'>
                    {item.quantite}
                  </td>
                  <td className='border border-gray-300 p-2'>{item.motif}</td>
                  <td className='border border-gray-300 p-2 flex justify-center items-center'>
                    <button
                      className='flex gap-2 border border-red-500 p-2 rounded text-red-500 transition-all ease-in-out duration-500 hover:bg-red-500 hover:text-white'
                      onClick={() => SupprimerUnPanier(index)}
                    >
                      <Trash />
                      supprimer
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
        <div className='flex justify-end p-3 m-5'>
          <button
            className='flex gap-2 text-white bg-green-500 p-2 rounded'
            onClick={HandleSubmit}
          >
            <Send />
            Envoyer la demande
          </button>
        </div>
      </div>
    </div>
  );
};

export default Demandes;
