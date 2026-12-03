/** @format */

/** @format */

import React, { useState } from "react";
import useFetch from "../hooks/useFetch";
import {
  ShoppingCart,
  Package,
  CalendarDays,
  Plus,
  Trash2,
} from "lucide-react";

const Achat = () => {
  // Informations générales
  const [dateAchat, setDateAchat] = useState("");
  const [demandeId, setDemandeId] = useState("");

  // Informations du matériel
  const [formData, setFormData] = useState({
    designation: "",
    prix_unitaire: "",
    quantite: "",
    fournisseur: "",
    telephone: "",
  });

  // Panier
  const [panier, setPanier] = useState([]);

  //demande validé

  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/demande/valide",
  );

  if (loading) {
    return <p>Chargement...</p>;
  }
  if (error) {
    return <p>{error.message}</p>;
  }

  const resultats = data?.resultat || [];

  // Modifier les champs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Ajouter au panier
  const AjouterPanier = () => {
    const { designation, prix_unitaire, quantite, fournisseur, telephone } =
      formData;

    if (
      !designation.trim() ||
      !prix_unitaire ||
      !quantite ||
      !fournisseur.trim() ||
      !telephone.trim()
    ) {
      alert("Veuillez remplir tous les champs du matériel.");
      return;
    }

    if (Number(prix_unitaire) <= 0 || Number(quantite) <= 0) {
      alert("Le prix et la quantité doivent être positifs.");
      return;
    }

    const nouveauMateriel = {
      id: Date.now(),
      designation: designation.trim(),
      prix_unitaire: Number(prix_unitaire),
      quantite: Number(quantite),
      fournisseur: fournisseur.trim(),
      telephone,
    };

    setPanier((prev) => [...prev, nouveauMateriel]);

    // Réinitialiser les champs du matériel
    setFormData({
      designation: "",
      prix_unitaire: "",
      quantite: "",
      fournisseur: "",
      telephone: "",
    });
  };

  // Supprimer un matériel
  const SupprimerMateriel = (id) => {
    setPanier((prev) => prev.filter((materiel) => materiel.id !== id));
  };

  // Calculer le montant total
  const montantTotal = panier.reduce(
    (total, materiel) => total + materiel.prix_unitaire * materiel.quantite,
    0,
  );

  // Enregistrer l'achat

  const EnregistrerAchat = async (e) => {
    e.preventDefault();

    if (!demandeId || !dateAchat) {
      alert("Veuillez sélectionner une demande et une date d'achat.");
      return;
    }

    if (panier.length === 0) {
      alert("Veuillez ajouter au moins un matériel au panier.");
      return;
    }

    const achat = {
      demande_id: demandeId,
      date_achat: dateAchat,
      details: panier.map((materiel) => ({
        designation: materiel.designation,
        PrixU: materiel.prix_unitaire,
        nombre: materiel.quantite,
        nom_frns: materiel.fournisseur,
        tel_frns: materiel.telephone,
      })),
    };

    try {
      const response = await fetch("http://localhost:8000/api/achat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(achat),
      });

      const resultat = await response.json();

      if (!response.ok) {
        throw new Error(resultat.message);
      }

      alert(resultat.message);

      setPanier([]);
      setDemandeId("");
      setDateAchat("");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className='w-full max-w-5xl mx-auto p-4 md:p-6'>
      <div className='bg-white shadow-sm rounded-xl overflow-hidden'>
        {/* Header */}
        <div className='bg-blue-600 px-6 py-5 flex items-center gap-3'>
          <div className='bg-white/20 p-3 rounded-lg'>
            <ShoppingCart className='text-white' size={25} />
          </div>

          <div>
            <h2 className='text-xl md:text-2xl font-bold text-white'>
              Achat des matériels informatiques
            </h2>
            <p className='text-blue-100 text-sm mt-1'>
              Enregistrer les informations des achats
            </p>
          </div>
        </div>

        <form onSubmit={EnregistrerAchat} className='p-5 md:p-7 space-y-7'>
          {/* Informations générales */}
          <section>
            <h3 className='text-gray-800 font-semibold text-lg mb-4 flex items-center gap-2'>
              <CalendarDays className='text-blue-600' size={20} />
              Informations générales
            </h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Demande d'achat
                </label>

                <select
                  name='demande'
                  value={demandeId}
                  onChange={(e) => setDemandeId(e.target.value)}
                  required
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                >
                  <option value='' disabled>
                    -- Sélectionner une demande --
                  </option>
                  {resultats.map((result, index) => (
                    <option value={result.id} key={result.id}>
                      {result.date_demande.split("T")[0]}
                      -- {result.nom_departements}
                    </option>
                  ))}

                  {/* À remplacer par les demandes provenant du backend */}
                </select>
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Date d'achat
                </label>

                <input
                  type='date'
                  value={dateAchat}
                  onChange={(e) => setDateAchat(e.target.value)}
                  required
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>
            </div>
          </section>

          <div className='border-t border-gray-200' />

          {/* Informations matériel */}
          <section>
            <h3 className='text-gray-800 font-semibold text-lg mb-4 flex items-center gap-2'>
              <Package className='text-blue-600' size={20} />
              Informations du matériel
            </h3>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Désignation
                </label>

                <input
                  type='text'
                  name='designation'
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder='Ex : Ordinateur HP'
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Prix unitaire (Ar)
                </label>

                <input
                  type='number'
                  name='prix_unitaire'
                  value={formData.prix_unitaire}
                  onChange={handleChange}
                  placeholder='0'
                  min='1'
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Quantité
                </label>

                <input
                  type='number'
                  name='quantite'
                  value={formData.quantite}
                  onChange={handleChange}
                  placeholder='0'
                  min='1'
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Nom fournisseur
                </label>

                <input
                  type='text'
                  name='fournisseur'
                  value={formData.fournisseur}
                  onChange={handleChange}
                  placeholder='Nom fournisseur'
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  Téléphone fournisseur
                </label>

                <input
                  type='tel'
                  name='telephone'
                  value={formData.telephone}
                  onChange={handleChange}
                  placeholder='034 XX XXX XX'
                  className='border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>
            </div>

            {/* Bouton ajouter */}
            <div className='flex justify-end mt-5'>
              <button
                type='button'
                onClick={AjouterPanier}
                className='flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm'
              >
                <Plus size={19} />
                Ajouter au panier
              </button>
            </div>
          </section>

          <div className='border-t border-gray-200' />

          {/* Panier */}
          <section className='border border-gray-200 rounded-xl overflow-hidden'>
            <div className='bg-gray-100 px-5 py-4 flex items-center justify-between'>
              <h3 className='font-semibold text-gray-800 flex items-center gap-2'>
                <ShoppingCart className='text-blue-600' size={20} />
                Panier des matériels
              </h3>

              <span className='bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full'>
                {panier.length} article(s)
              </span>
            </div>

            <div className='overflow-x-auto'>
              <table className='w-full text-sm text-left'>
                <thead className='bg-gray-50 text-gray-600'>
                  <tr>
                    <th className='px-4 py-3'>Désignation</th>
                    <th className='px-4 py-3'>Prix unitaire</th>
                    <th className='px-4 py-3'>Quantité</th>
                    <th className='px-4 py-3'>Fournisseur</th>
                    <th className='px-4 py-3'>Téléphone</th>
                    <th className='px-4 py-3'>Total</th>
                    <th className='px-4 py-3 text-center'>Action</th>
                  </tr>
                </thead>

                <tbody className='divide-y divide-gray-200 text-gray-700'>
                  {panier.length > 0 ?
                    panier.map((materiel) => (
                      <tr key={materiel.id}>
                        <td className='px-4 py-3 font-medium'>
                          {materiel.designation}
                        </td>

                        <td className='px-4 py-3 whitespace-nowrap'>
                          {materiel.prix_unitaire.toLocaleString("fr-FR")} Ar
                        </td>

                        <td className='px-4 py-3'>{materiel.quantite}</td>

                        <td className='px-4 py-3'>{materiel.fournisseur}</td>

                        <td className='px-4 py-3 whitespace-nowrap'>
                          {materiel.telephone}
                        </td>

                        <td className='px-4 py-3 font-semibold whitespace-nowrap'>
                          {(
                            materiel.prix_unitaire * materiel.quantite
                          ).toLocaleString("fr-FR")}{" "}
                          Ar
                        </td>

                        <td className='px-4 py-3 text-center'>
                          <button
                            type='button'
                            onClick={() => SupprimerMateriel(materiel.id)}
                            className='text-red-500 hover:text-red-700'
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  : <tr>
                      <td
                        colSpan='7'
                        className='text-center py-8 text-gray-400'
                      >
                        <ShoppingCart size={30} className='mx-auto mb-2' />
                        Aucun matériel dans le panier
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>

            {/* Montant total */}
            <div className='bg-gray-50 border-t border-gray-200 p-5 flex justify-end'>
              <div className='text-right'>
                <p className='text-sm text-gray-500'>Montant total</p>

                <h3 className='text-xl font-bold text-blue-600'>
                  {montantTotal.toLocaleString("fr-FR")} Ar
                </h3>
              </div>
            </div>
          </section>

          {/* Enregistrer */}
          <div className='flex justify-end pt-2'>
            <button
              type='submit'
              disabled={panier.length === 0}
              className='px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition'
            >
              Enregistrer l'achat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Achat;
