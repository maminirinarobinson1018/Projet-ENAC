/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import {
  ClipboardList,
  Clock,
  CircleCheck,
  CircleX,
  LoaderCircle,
} from "lucide-react";

const Cards = () => {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/dashboard",
  );

  if (error) {
    return <p className='text-red-500'>{error.message}</p>;
  }

  if (loading) {
    return <p className='text-slate-500'>Chargement...</p>;
  }

  if (!data) {
    return <p>Aucune donnée disponible.</p>;
  }

  const cards = [
    {
      titre: "Total demandes",
      valeur: data.demande,
      icon: ClipboardList,
      couleur: "bg-blue-100",
      couleurIcone: "bg-blue-600",
      couleurTexte: "text-blue-700",
    },
    {
      titre: "En attente",
      valeur: data.demandeEnAttente,
      icon: Clock,
      couleur: "bg-amber-100",
      couleurIcone: "bg-amber-500",
      couleurTexte: "text-amber-700",
    },
    {
      titre: "Validées",
      valeur: data.demandeValide,
      icon: CircleCheck,
      couleur: "bg-emerald-100",
      couleurIcone: "bg-emerald-600",
      couleurTexte: "text-emerald-700",
    },
    {
      titre: "En cours",
      valeur: data.demandeEncours,
      icon: LoaderCircle,
      couleur: "bg-violet-100",
      couleurIcone: "bg-violet-600",
      couleurTexte: "text-violet-700",
    },
    {
      titre: "Refusées",
      valeur: data.demandeRefuse,
      icon: CircleX,
      couleur: "bg-red-100",
      couleurIcone: "bg-red-600",
      couleurTexte: "text-red-700",
    },
  ];

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mx-5'>
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className={`${card.couleur} rounded-xl p-5 shadow-sm border border-white flex items-center gap-4`}
          >
            <div className={`${card.couleurIcone} p-3 rounded-full text-white`}>
              <Icon size={25} />
            </div>

            <div>
              <span className='text-3xl font-bold text-slate-900'>
                {card.valeur}
              </span>

              <h3 className={`text-sm font-medium ${card.couleurTexte}`}>
                {card.titre}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Cards;
