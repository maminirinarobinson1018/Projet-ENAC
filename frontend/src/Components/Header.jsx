/** @format */

import React from "react";
import { Monitor, Bell, CircleUser } from "lucide-react";
import GmailConnexion from "./GmailConnexion";

function Header() {
  return (
    <div className='flex justify-between bg-[#36415A] p-2 m-1 rounded'>
      <div className='flex items-center gap-3 p-2'>
        <div className='bg-[#18447e] text-white p-2 rounded-md'>
          <Monitor />
        </div>
        <div>
          <h3 className='text-lg font-semibold text-white'>
            Gestion Suivi Achat
          </h3>
        </div>
      </div>
      <div className='flex items-center gap-3 p-2 text-white'>
        <Bell />
        <CircleUser />
        <GmailConnexion />
      </div>
    </div>
  );
}

export default Header;
