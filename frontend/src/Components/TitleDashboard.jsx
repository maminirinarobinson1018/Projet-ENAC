/** @format */

import React from "react";
import { ChartNoAxesCombined } from "lucide-react";

const TitleDashboard = () => {
  return (
    <div className='flex items-center gap-3 mx-5 my-4'>
      <div className='text-blue-600'>
        <ChartNoAxesCombined size={40} />
      </div>
      <div>
        <h3 className='text-xl font-medium'>Tableau de bord</h3>
        <p className='text-gray-700'>
          {" "}
          Suivi de demande et d'achat du matériel informatique
        </p>
      </div>
    </div>
  );
};

export default TitleDashboard;
