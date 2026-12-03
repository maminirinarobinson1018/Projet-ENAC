/** @format */

import React, { useState } from "react";
import useFetch from "../hooks/useFetch";

function ListeAchat() {
  const [page, setPage] = useState(1);
  const [achatSelectionne, setAchatSelectionne] = useState(null);

  const limit = 3;

  const { data, loading, error } = useFetch(
    `http://localhost:8000/api/achat?page=${page}&limit=${limit}`,
  );

  console.log(data);

  // Maka ny achats avy amin'ny backend
  const achats =
    Array.isArray(data?.resultat?.AchatAvecDetails) ?
      data.resultat.AchatAvecDetails
    : [];

  const totalPage = data?.resultat?.totalPage || 1;

  // Formatage montant
  const formatMontant = (montant) => {
    return Number(montant || 0).toLocaleString("fr-FR") + " Ar";
  };

  // Calcul total achat
  const calculerTotal = (details) => {
    return details.reduce(
      (somme, detail) =>
        somme + Number(detail.PrixU || 0) * Number(detail.nombre || 0),
      0,
    );
  };

  if (loading) {
    return <p className='p-6'>Chargement des achats...</p>;
  }

  if (error) {
    return (
      <p className='p-6 text-red-500'>Erreur lors du chargement des achats.</p>
    );
  }

  return (
    <div className='p-6'>
      {/* En-tête */}
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl font-bold'>Liste des achats</h1>

        <span className='text-gray-500'>
          Total : {data?.resultat?.total || 0} achats
        </span>
      </div>

      {/* Liste des achats */}
      {achats.length === 0 ?
        <p className='text-center text-gray-500 py-10'>Aucun achat trouvé.</p>
      : <div className='space-y-4'>
          {achats.map((achat) => (
            <div
              key={achat.id}
              className='bg-white rounded-xl shadow p-5 border'
            >
              {/* Informations achat */}
              <div className='flex justify-between items-center'>
                <div>
                  <h2 className='font-bold text-lg'>Achat #{achat.id}</h2>

                  <p className='text-gray-500 text-sm'>
                    Date :{" "}
                    {new Date(achat.date_achat).toLocaleDateString("fr-FR")}
                  </p>

                  <p className='text-green-600 font-semibold mt-1'>
                    Total : {formatMontant(calculerTotal(achat.details || []))}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setAchatSelectionne(
                      achatSelectionne === achat.id ? null : achat.id,
                    )
                  }
                  className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg'
                >
                  {achatSelectionne === achat.id ? "Fermer" : "Voir détails"}
                </button>
              </div>

              {/* Détails achat */}
              {achatSelectionne === achat.id && (
                <div className='mt-5 overflow-x-auto'>
                  {achat.details?.length > 0 ?
                    <table className='w-full text-sm text-left'>
                      <thead className='bg-gray-100'>
                        <tr>
                          <th className='p-3'>Désignation</th>
                          <th className='p-3'>Quantité</th>
                          <th className='p-3'>Prix unitaire</th>
                          <th className='p-3'>Total</th>
                          <th className='p-3'>Fournisseur</th>
                        </tr>
                      </thead>

                      <tbody>
                        {achat.details.map((detail) => (
                          <tr key={detail.id} className='border-b'>
                            <td className='p-3'>{detail.designation}</td>

                            <td className='p-3'>{detail.nombre}</td>

                            <td className='p-3'>
                              {formatMontant(detail.PrixU)}
                            </td>

                            <td className='p-3 font-semibold'>
                              {formatMontant(
                                Number(detail.PrixU) * Number(detail.nombre),
                              )}
                            </td>

                            <td className='p-3'>
                              {detail.nom_frns}
                              <br />
                              <span className='text-gray-500'>
                                {detail.tel_frns}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  : <p className='text-gray-500 py-4'>
                      Aucun détail pour cet achat.
                    </p>
                  }
                </div>
              )}
            </div>
          ))}
        </div>
      }

      {/* Pagination */}
      <div className='flex justify-center items-center gap-4 mt-8'>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className='px-4 py-2 rounded bg-gray-200 disabled:opacity-40'
        >
          Précédent
        </button>

        <span>
          Page {page} / {totalPage}
        </span>

        <button
          disabled={page >= totalPage}
          onClick={() => setPage(page + 1)}
          className='px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-40'
        >
          Suivant
        </button>
      </div>
    </div>
  );
}

export default ListeAchat;
