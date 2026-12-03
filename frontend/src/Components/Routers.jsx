/** @format */

import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../Pages/Login";
import Departements from "./Departements";
import ProtectedRoute from "./ProtectedRoute";
import ListDemande from "./ListDemande";
import Demandes from "../Pages/Demandes";
import TransmissionDemande from "../Pages/TransmissionDemande";
import Achat from "../Pages/Achat";
import Dashboard from "../Pages/Dashboard";
import ListeAchat from "../Pages/ListeAchat";

function Routers() {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/departements' element={<Departements />} />
        <Route path='/demandes' element={<ListDemande />} />
        <Route path='/nouvelle/demande' element={<Demandes />} />
        <Route path='/transmission' element={<TransmissionDemande />} />
        <Route path='/achat' element={<Achat />} />
        <Route path='/listes/achat' element={<ListeAchat />} />
      </Route>
    </Routes>
  );
}

export default Routers;
