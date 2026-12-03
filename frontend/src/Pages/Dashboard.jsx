/** @format */

import React from "react";
import Cards from "../Components/Cards";
import TitleDashboard from "../Components/TitleDashboard";
import Graphique from "../Components/Graphique";
import Barchar from "../Components/Barchar";

const Dashboard = () => {
  return (
    <div>
      <TitleDashboard />
      <div>
        <Cards />
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 m-5 min-w-0'>
          <div className='min-w-0 w-full'>
            <Barchar />
          </div>

          <div className='min-w-0 w-full'>
            <Graphique />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
