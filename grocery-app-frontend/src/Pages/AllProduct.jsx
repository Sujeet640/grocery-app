import React, { useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartArrowDown, faStar } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { NavLink } from "react-router-dom";
import { addToGuestCart,addToUserCart } from "../Utils/CartHelper";
import { loginContext } from "../ContextApi/Contexts";

export default function AllProduct() {
  let [products, setAllProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`${Url}api/product/get-all-products`)
      .then((res) => res.data)
      .then((final) => {
        setAllProducts(final);
        // console.log(final);
      });
  }, []);

  return (
    <>
      <Header />
      <section className="w-full lg:py-[40px] p-[20px]  ">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid lg:grid-cols-5 grid-cols-2 lg:gap-6 gap-3 flex-wrap mt-3 ">
            {products.length > 0
              ? products.map((value, index) => {
                  return <BestSellers key={index} value={value} />;
                })
              : "No Data"}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

function BestSellers({ value }) {
  const { token } = useContext(loginContext);
  const addProducts = () => {
    const cartItem = {
      productId: value._id,
      productName: value.productName,
      productImage: value.productImage[0],
      productPrice: value.productPrice,
      offerPrice: value.offerPrice,
      quantity: 1,
    };

    if (token) {
      addToUserCart(cartItem, token);
      alert("Product added to cart successfully!");

    } else {
      addToGuestCart(cartItem);
      alert("Product added to cart successfully!");
    }
  };

  return (
    <div className="group p-4 border-2 border-red-100 rounded-[8px] ">
      <NavLink to={`/product-detail/${value._id}`} title="nav Link">
        <img
          src={value.productImage[0]}
          alt="Product Image"
          className="h-[150px] mx-auto group-hover:scale-110 "
        />
        <h1 className="text-gray-600 text-[15px]  font-bold mt-2">
          {value.productCategory.categoryName}
        </h1>
        <p className="font-bold text-gray-700 ">{value.productName}</p>
      </NavLink>
      <p>
        <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
        (4)
      </p>
      <div className="flex justify-between items-center">
        <div>
          <span className="line-through text-gray-400  lg:text-[18px] text-[15px] ">
            $ {value.productPrice}
          </span>
          <span className="text-[#5c945c] block  font-bold lg:text-[18px] text-[15px] mr-[5px]">
            $ {value.offerPrice}
          </span>
        </div>
        <div>
          <button
            onClick={addProducts}
            className="text-[#346234] border-2 py-1.5  px-3 text-[12px] rounded-[5px] bg-[#98c298] "
          >
            <FontAwesomeIcon
              icon={faCartArrowDown}
              className="text-[#499f49] text-[12px] lg:mr-[10px] mr-[5px] "
            />
            add
          </button>
        </div>
      </div>
    </div>
  );
}
