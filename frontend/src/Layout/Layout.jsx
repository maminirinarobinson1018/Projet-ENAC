/** @format */

import React from "react";
import Header from "../Components/Header";
import SideBar from "../Components/SideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className='flex flex-col gap-2'>
      <Header />
      <div className='flex-1'>
        <SideBar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
