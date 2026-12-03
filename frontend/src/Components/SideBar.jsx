/** @format */

import React, { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  FileText,
  ShoppingCart,
  Users,
  ChartColumn,
  LogOut,
  X,
  Menu,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function SideBar() {
  const [show, setShow] = useState(false);

  const menus = [
    {
      nom: "Dashboard",
      icon: LayoutDashboard,
      lien: "/dashboard",
    },
    {
      nom: "Départements",
      icon: Building2,
      lien: "/departements",
    },
    {
      nom: "Listes Demandes d'achat",
      icon: FileText,
      lien: "/demandes",
    },
    {
      nom: "Nouvelle demande",
      icon: ShoppingCart,
      lien: "/nouvelle/demande",
    },
    {
      nom: "Transmission Demande",
      icon: Users,
      lien: "/transmission",
    },
    {
      nom: "Achat",
      icon: ShoppingCart,
      lien: "/achat",
    },
    {
      nom: "Listes des achats",
      icon: ChartColumn,
      lien: "/listes/achat",
    },
    {
      nom: "Déconnexion",
      icon: LogOut,
      lien: "/deconnection",
    },
  ];

  return (
    <>
      {/* Bouton menu mobile */}
      <button
        onClick={() => setShow(!show)}
        className='fixed top-4 left-4 z-50 p-2 bg-[#1B365D] text-white rounded-lg lg:hidden'
      >
        {show ?
          <X size={24} />
        : <Menu size={24} />}
      </button>

      {/* Overlay mobile */}
      {show && (
        <div
          onClick={() => setShow(false)}
          className='fixed inset-0 bg-black/50 z-30 lg:hidden'
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40
          min-h-screen w-72
          bg-[#1B365D] text-sm
          shadow-xl px-5 py-6
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:shadow
          ${show ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <h3 className='text-white text-2xl font-bold mt-12 lg:mt-0 mb-10'>
          Menu principal
        </h3>

        <nav>
          <ul className='flex flex-col gap-2'>
            {menus.map((menu, index) => {
              const Icon = menu.icon;

              return (
                <li key={index}>
                  <NavLink
                    to={menu.lien}
                    onClick={() => setShow(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-all duration-200
                      ${
                        isActive ?
                          "bg-white text-[#1B365D] font-semibold"
                        : "text-white hover:bg-white/10"
                      }`
                    }
                  >
                    <Icon size={20} />
                    <span>{menu.nom}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default SideBar;
