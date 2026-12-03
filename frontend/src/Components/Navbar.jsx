/** @format */

/** @format */

import Header from "./Header";
import Routers from "./Routers";
import Sidebar from "./SideBar";
import React from "react";

function Navbar() {
  return (
    <div className='min-h-screen lg:flex bg-gray-100'>
      {/* Sidebar */}
      <Sidebar />

      {/* Contenu principal */}
      <div className='flex-1 min-w-0 lg:ml-0'>
        <div className='sticky top-0 z-10 bg-gray-100 border-b border-gray-200'>
          <Header />
        </div>

        <main className='p-4 md:p-6'>
          <Routers />
        </main>
      </div>
    </div>
  );
}

export default Navbar;
