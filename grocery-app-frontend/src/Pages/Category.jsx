import React, { useEffect, useState } from "react";

import axios from "axios";
import { NavLink } from "react-router-dom";

 const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/&/g, '')          // remove &
    .replace(/\s+/g, '-')       // replace spaces with -
    .replace(/[^\w-]+/g, '')    // remove non-word characters
    .replace(/--+/g, '-')       // replace multiple - with single -
    .trim();
};


export default function Category() {
  let [categories, setCategories] = useState([]);
  

  let fetchCategories = () => {
    axios
      .get(`http://127.0.0.1:5000/api/categorey/get-categorey`)
      .then((res) => res.data)
      .then((finalRes) => {
        setCategories(finalRes);
        // console.log(finalRes);
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      <section className="w-full lg:py-[40px] p-[20px]  ">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-gray-800 text-[28px] font-bold ">Categories</h1>
          <div className="grid lg:grid-cols-7 grid-cols-2 gap-5 mt-3 ">
            {categories.length > 0 ? (
              categories.map((item) => {
                return <Categories item={item} key={item._id} />;
              })
            ) : (
              <Categories />
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const Categories = ({ item }) => {
  
  
   if (!item || !item._id) return 'no data found';
  return (
    <NavLink to={`/products/${slugify(item.categoryName)}`}>
      <div className="group p-4 rounded-lg bg-pink-200 ">
        <img
          src={item.categoryImage}
          alt=""
          className="h-[140px] mx-auto group-hover:scale-110 "
        />
        <h1 className="text-gray-600 text-[16px] font-semibold text-center mt-2">
          {item.categoryName}
        </h1>
      </div>
    </NavLink>
  );
};



