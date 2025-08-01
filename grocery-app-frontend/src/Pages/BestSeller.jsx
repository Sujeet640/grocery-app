import React, { useContext, useEffect, useState } from "react";

import potato from "../Image/potato.png";
import desktobottomImg from "../Image/bottom_banner_image.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartArrowDown,
  faStar,
  faStarHalf,
} from "@fortawesome/free-solid-svg-icons";
import carImg from "../Image/delivery.svg";
import mobilebanner30 from "../Image/mobile-banner30.png";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { NavLink, useNavigate } from "react-router-dom";
import { addToGuestCart, addToUserCart } from "../Utils/CartHelper";
import { loginContext } from "../ContextApi/Contexts";

export default function BestSeller() {
  const [bannerImg, setbannerImg] = useState(desktobottomImg);

  useEffect(() => {
    const updateImage = () => {
      const isMobile = window.innerWidth <= 768;
      setbannerImg(isMobile ? mobilebanner30 : desktobottomImg);
    };

    updateImage(); // Run initially
    window.addEventListener("resize", updateImage);

    return () => window.removeEventListener("resize", updateImage);
  }, []);

  let [products, setAllProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`${Url}api/product/get-all-products`)
      .then((res) => res.data)
      .then((final) => {
        const firstTenProducts = final.slice(0, 10); // Get only first 10
        setAllProducts(firstTenProducts);
        // console.log(firstTenProducts);
      });
  }, []);

  return (
    <>
      <section className="w-full lg:py-[40px] p-[20px]  ">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-gray-800 text-[28px] font-bold ">Best Seller</h1>
          <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 lg:gap-6 gap-4 flex-wrap mt-3 ">
            {products.map((value, index) => {
              return <BestSellerProduct value={value} key={index} />;
            })}
          </div>

          <div
            className="relative lg:h-[500px] h-[550px]  mt-[50px]"
            style={{
              backgroundImage: `url(${bannerImg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
              // height: auto, // adjust as needed
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24">
              <div className="space-y-4">
                <p className="text-xl font-bold  mb-4">Why We Are the Best?</p>
                <div className="flex gap-3 items-center">
                  <img
                    className="w-[30px] lg:w-auto "
                    src={carImg}
                    alt="Delivery Icon"
                  />
                  <div>
                    <p className="lg:text-[23px] text-gray-600 font-semibold">
                      Fastest Delivery
                    </p>
                    <p className="lg:text-[14px] text-[12px] text-gray-400">
                      Groceries delivered in under 30 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <img
                    className="w-[30px] lg:w-auto "
                    src={carImg}
                    alt="Delivery Icon"
                  />
                  <div>
                    <p className="lg:text-[23px] text-gray-600 font-semibold">
                      Fastest Delivery
                    </p>
                    <p className="lg:text-[14px] text-[12px] text-gray-400">
                      Groceries delivered in under 30 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <img
                    className="w-[30px] lg:w-auto "
                    src={carImg}
                    alt="Delivery Icon"
                  />
                  <div>
                    <p className="lg:text-[23px] text-gray-600 font-semibold">
                      Fastest Delivery
                    </p>
                    <p className="lg:text-[14px] text-[12px] text-gray-400">
                      Groceries delivered in under 30 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <img
                    className="w-[30px] lg:w-auto "
                    src={carImg}
                    alt="Delivery Icon"
                  />
                  <div>
                    <p className="lg:text-[23px] text-gray-600 font-semibold">
                      Fastest Delivery
                    </p>
                    <p className="lg:text-[14px] text-[12px] text-gray-400">
                      Groceries delivered in under 30 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BestSellerProduct({ value }) {
  let { token } = useContext(loginContext);

  const saveCartData = () => {
    // const { token } = useContext(loginContext);

    const cartItem = {
      productId: value._id,
      productName: value.productName,
      productImage: value.productImage[0],
      productPrice: value.productPrice,
      offerPrice: value.offerPrice,
      quantity: 1,
    };

    if (token) {
     addToUserCart(cartItem,token)
      alert("Product added to cart successfully!");
      localStorage.removeItem(cartItem)
      
    } else {
      addToGuestCart(cartItem);
      alert("Product added to cart successfully!");
    }
  };

  return (
    <div className="group  border rounded-lg p-4 hover:shadow-lg transition ">
      <NavLink
        to={`/product-detail/${value._id}`}
        className="no-underline text-black"
      >
        <img
          src={value.productImage[0]}
          alt=""
          className="h-[150px] mx-auto group-hover:scale-110 "
        />
        <h1 className="text-gray-600 text-[14px]  font-semibold mt-2">
          {value.productCategory.categoryName}
        </h1>
        <p className="font-bold text-gray-700 ">{value.productName}</p>
        <p>
          <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
          <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
          <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
          <FontAwesomeIcon className="text-[#499f49]" icon={faStarHalf} />
          (3.5)
        </p>
      </NavLink>
      <div className="flex justify-between items-center">
        <div>
          <span className="line-through text-gray-400  lg:text-[18px] text-[15px] ">
            ₹ {value.productPrice}
          </span>
          <span className="text-[#5c945c] block  font-bold lg:text-[18px] text-[15px] mr-[5px]">
            ₹ {value.offerPrice}
          </span>
        </div>
        <div>
          <button
            onClick={saveCartData}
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
