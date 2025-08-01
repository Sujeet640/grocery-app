import axios from "axios";
import React, { useEffect, useState } from "react";
import { baseUrl } from "../baseUrl/BaseUrl";
import { NavLink } from "react-router-dom";

export default function ViewCategory() {
  let [viewData, setViewData] = useState([]);

  let ViewCategory=()=>{
     axios
      .get(`${baseUrl}/api/categorey/get-categorey`)
      .then((res) => res.data)
      .then((final) => {
        console.log(final);
        setViewData(final);
      });
  }

  let deleteRow=(delId)=>{
    console.log(delId);
    axios.get(`${baseUrl}/api/categorey/delete-category/${delId}`)
    .then((res)=>res.data)
    .then((final)=>{
      ViewCategory()
    })
  }

  useEffect(() => {
   ViewCategory()
  }, []);

  return (
    <>
      <section className="p-5">
        <table className="w-[1000px] mx-auto mt-8 border border-green-500 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-green-100 text-green-800 font-semibold">
            <tr>
              <th className="px-6 py-3 border-b border-green-300 text-left">
                Category Name
              </th>
              <th className="px-6 py-3 border-b border-green-300 text-left">
                Category Description
              </th>
              <th className="px-6 py-3 border-b border-green-300 text-left">
                Image
              </th>
              <th className="px-6 py-3 border-b border-green-300 text-left">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Sample row, map through data here */}
            {viewData.map((v, i) => {
              return (
                <tr key={i} className="hover:bg-green-50">
                  <td className="px-6 py-4 border-b border-green-200">
                    {v.categoryName}
                  </td>
                  <td className="px-6 py-4 border-b border-green-200">
                    {v.categoryDesc}
                  </td>
                  <td className="px-6 py-4 border-b border-green-200">
                    <img
                      src={v.categoryImage}
                      alt="Category"
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4 border-b border-green-200 space-x-2">
                    <NavLink to={`/admin-dashboard/category/${v._id}`}>

                    <button  className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
                      Edit
                    </button>
                    </NavLink>

                    
                    <button onClick={()=>deleteRow(v._id)} className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}
