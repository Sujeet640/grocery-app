import React, { useContext } from "react";
import { AdminContext } from "../context/ContexApi";

export default function Header() {
  let {logOut} = useContext(AdminContext)
  return (
    <header className="bg-red-800 text-white flex justify-between items-center px-6 py-3 shadow">
      <h1 className="text-2xl font-bold">Hi! Admin</h1>
      <button className="bg-gray-700 text-white py-2 px-4 rounded" onClick={logOut}>Logout</button>
    </header>
  );
}
