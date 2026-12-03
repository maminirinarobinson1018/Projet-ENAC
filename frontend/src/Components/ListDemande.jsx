/** @format */

import React, { useState } from "react";
import useFetch from "../hooks/useFetch";
import {
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  FileText,
  Filter,
  RotateCcw,
} from "lucide-react";

function ListDemande() {
  // Pagination
  const [page, setPage] = useState(1);
  const limit = 4;

  // Affichage détails
  const [showDetails, setShowDetails] = useState(null);

  // Filtres
  const [typeFiltre, setTypeFiltre] = useState("all");
  const [dateDemande, setDateDemande] = useState("");
  const [status, setStatus] = useState("");

  // Filtres appliqués
  const [filtresAppliques, setFiltresAppliques] = useState({
    date_demande: "",
    status: "",
  });

  // Construction URL
  const params = new URLSearchParams();

  params.set("page", page);
  params.set("limit", limit);

  if (filtresAppliques.date_demande) {
    params.set("date_demande", filtresAppliques.date_demande);
  }

  if (filtresAppliques.status) {
    params.set("status", filtresAppliques.status);
  }

  // Récupération des demandes
  const { data, loading, error } = useFetch(
    `http://localhost:8000/api/demande/filtre?${params.toString()}`,
  );

  console.log("Mes données: ", data);

  const demandes = data?.resultat?.resultat || [];
  const totalPage = data?.resultat?.totalPage || 1;

  // Application des filtres
  const handleFiltrer = () => {
    const nouveauxFiltres = {
      date_demande:
        typeFiltre === "date" || typeFiltre === "both" ? dateDemande : "",
      status: typeFiltre === "status" || typeFiltre === "both" ? status : "",
    };

    setPage(1);
    setShowDetails(null);
    setFiltresAppliques(nouveauxFiltres);
  };

  // Réinitialisation
  const handleReset = () => {
    setTypeFiltre("all");
    setDateDemande("");
    setStatus("");
    setPage(1);
    setShowDetails(null);

    setFiltresAppliques({
      date_demande: "",
      status: "",
    });
  };

  // Style statut
  const getStatusStyle = (status) => {
    switch (status) {
      case "en_attente":
        return "bg-yellow-100 text-yellow-700";

      case "en_cours":
        return "bg-blue-100 text-blue-700";

      case "validee":
        return "bg-green-100 text-green-700";

      case "refusee":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Libellé statut
  const getStatusLabel = (status) => {
    const labels = {
      en_attente: "En attente",
      en_cours: "En cours",
      validee: "Validée",
      refusee: "Refusée",
    };

    return labels[status] || status;
  };

  // Chargement
  if (loading) {
    return (
      <div className='flex justify-center items-center min-h-60'>
        <p className='text-gray-500 animate-pulse'>
          Chargement des demandes...
        </p>
      </div>
    );
  }

  // Erreur
  if (error) {
    return (
      <p className='text-red-500 text-center p-5'>
        Erreur lors du chargement des demandes.
      </p>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 p-4 md:p-8'>
      {/* EN-TÊTE */}
      <div className='mb-8'>
        <h1 className='text-2xl md:text-3xl font-bold text-[#071B2B]'>
          Liste des demandes
        </h1>

        <p className='text-gray-500 mt-2'>
          Consultez et gérez les demandes d'achat.
        </p>
      </div>

      {/* FILTRE */}
      <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6'>
        <h2 className='font-bold text-[#071B2B] mb-4 flex items-center gap-2'>
          <Filter size={19} />
          Filtrer les demandes
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {/* TYPE FILTRE */}
          <div>
            <label className='block text-sm font-medium text-gray-600 mb-2'>
              Choisir un filtre
            </label>

            <select
              value={typeFiltre}
              onChange={(e) => {
                setTypeFiltre(e.target.value);
                setDateDemande("");
                setStatus("");
              }}
              className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
            >
              <option value='all'>Toutes les demandes</option>
              <option value='date'>Par date</option>
              <option value='status'>Par statut</option>
              <option value='both'>Par date et statut</option>
            </select>
          </div>

          {/* DATE */}
          {(typeFiltre === "date" || typeFiltre === "both") && (
            <div>
              <label className='block text-sm font-medium text-gray-600 mb-2'>
                Date de demande
              </label>

              <input
                type='date'
                value={dateDemande}
                onChange={(e) => setDateDemande(e.target.value)}
                className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
          )}

          {/* STATUT */}
          {(typeFiltre === "status" || typeFiltre === "both") && (
            <div>
              <label className='block text-sm font-medium text-gray-600 mb-2'>
                Statut
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500'
              >
                <option value=''>Choisir un statut</option>
                <option value='en_attente'>En attente</option>
                <option value='en_cours'>En cours</option>
                <option value='validee'>Validée</option>
                <option value='refusee'>Refusée</option>
              </select>
            </div>
          )}
        </div>

        {/* BOUTONS */}
        <div className='flex flex-wrap gap-3 mt-5'>
          <button
            onClick={handleFiltrer}
            disabled={
              (typeFiltre === "date" && !dateDemande) ||
              (typeFiltre === "status" && !status) ||
              (typeFiltre === "both" && (!dateDemande || !status))
            }
            className='flex items-center gap-2 bg-[#071B2B] text-white px-5 py-2.5 rounded-lg hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed'
          >
            <Filter size={17} />
            Filtrer
          </button>

          <button
            onClick={handleReset}
            className='flex items-center gap-2 border border-gray-300 text-gray-600 px-5 py-2.5 rounded-lg hover:bg-gray-100'
          >
            <RotateCcw size={17} />
            Réinitialiser
          </button>
        </div>
      </div>

      {/* NOMBRE DE DEMANDES */}
      <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6 flex items-center gap-4'>
        <div className='bg-blue-100 p-3 rounded-xl'>
          <FileText size={25} className='text-blue-600' />
        </div>

        <div>
          <p className='text-sm text-gray-500'>Demandes affichées</p>

          <h2 className='text-2xl font-bold text-[#071B2B]'>
            {demandes.length}
          </h2>
        </div>
      </div>

      {/* LISTE DES DEMANDES */}
      <div className='flex flex-col gap-5'>
        {demandes.length === 0 ?
          <div className='bg-white rounded-xl p-10 text-center shadow-sm'>
            <FileText size={40} className='mx-auto text-gray-300 mb-3' />

            <p className='text-gray-500'>Aucune demande disponible.</p>
          </div>
        : demandes.map((demande) => (
            <div
              key={demande.id}
              className='bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition duration-300 overflow-hidden'
            >
              {/* INFORMATIONS DEMANDE */}
              <div className='p-5 md:p-6'>
                <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5'>
                  <div>
                    <p className='text-sm text-gray-400 mb-1'>
                      Demande N° {demande.id}
                    </p>

                    <h2 className='text-lg font-bold text-[#071B2B]'>
                      {demande.nom_departements}
                    </h2>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${getStatusStyle(demande.status)}`}
                  >
                    {getStatusLabel(demande.status)}
                  </span>
                </div>

                {/* INFORMATIONS */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5'>
                  <div className='bg-gray-50 rounded-lg p-4'>
                    <p className='text-xs text-gray-400 mb-1'>
                      Date de demande
                    </p>

                    <p className='font-semibold text-gray-700'>
                      {demande.date_demande ?
                        demande.date_demande.split("T")[0]
                      : "-"}
                    </p>
                  </div>

                  <div className='bg-gray-50 rounded-lg p-4'>
                    <p className='text-xs text-gray-400 mb-1'>Département</p>

                    <p className='font-semibold text-gray-700'>
                      {demande.nom_departements}
                    </p>
                  </div>
                </div>

                {/* BOUTON DETAILS */}
                <button
                  onClick={() =>
                    setShowDetails(
                      showDetails === demande.id ? null : demande.id,
                    )
                  }
                  className='flex items-center gap-2 bg-[#071B2B] text-white px-5 py-2.5 rounded-lg hover:bg-blue-800 transition duration-300 text-sm font-medium'
                >
                  {showDetails === demande.id ?
                    <>
                      <EyeOff size={17} />
                      Masquer détails
                    </>
                  : <>
                      <Eye size={17} />
                      Voir détails
                    </>
                  }
                </button>
              </div>

              {/* TABLEAU DETAILS */}
              {showDetails === demande.id && (
                <div className='border-t border-gray-200 p-5 bg-gray-50'>
                  <h3 className='font-bold text-[#071B2B] mb-4'>
                    Détails de la demande
                  </h3>

                  <div className='overflow-x-auto rounded-lg border border-gray-200'>
                    <table className='w-full text-sm text-left'>
                      <thead className='bg-[#071B2B] text-white'>
                        <tr>
                          <th className='p-3'>Désignation</th>
                          <th className='p-3'>Motif</th>
                          <th className='p-3 text-center'>Quantité</th>
                        </tr>
                      </thead>

                      <tbody className='bg-white'>
                        {demande?.details?.length > 0 ?
                          demande.details.map((detail, index) => (
                            <tr
                              key={index}
                              className='border-b border-gray-100 hover:bg-gray-50 transition'
                            >
                              <td className='p-3 text-gray-700'>
                                {detail.designation}
                              </td>

                              <td className='p-3 text-gray-600'>
                                {detail.motif}
                              </td>

                              <td className='p-3 text-center font-semibold text-gray-700'>
                                {detail.quantite}
                              </td>
                            </tr>
                          ))
                        : <tr>
                            <td
                              colSpan='3'
                              className='p-5 text-center text-gray-400'
                            >
                              Aucun détail disponible.
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))
        }
      </div>

      {/* PAGINATION */}
      <div className='flex justify-center items-center gap-4 mt-8'>
        <button
          disabled={page === 1}
          onClick={() => {
            setPage((prev) => prev - 1);
            setShowDetails(null);
          }}
          className='flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition'
        >
          <ChevronLeft size={18} />
          Précédent
        </button>

        <span className='font-semibold text-[#071B2B]'>
          {page} / {totalPage}
        </span>

        <button
          disabled={page >= totalPage}
          onClick={() => {
            setPage((prev) => prev + 1);
            setShowDetails(null);
          }}
          className='flex items-center gap-1 px-4 py-2 rounded-lg bg-[#071B2B] text-white hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition'
        >
          Suivant
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default ListDemande;
