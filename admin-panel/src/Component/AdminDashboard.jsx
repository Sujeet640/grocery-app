import React from "react";
import Sidebar from "../Component/Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";


export default function AdminDashboard() {
  return (
    <>
      <div className='flex '>
    
        <Sidebar />
         <div className='flex-1 ml-[300px] '> 
          <Header />
          
          <Outlet/>
        </div> 

      </div>
    </>
  );
}
