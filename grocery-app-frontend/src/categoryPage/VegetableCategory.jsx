import React, { useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartArrowDown,
  faStar,
  faStarHalf,
} from "@fortawesome/free-solid-svg-icons";
import { addToGuestCart, addToUserCart } from "../Utils/CartHelper";
import { loginContext } from "../ContextApi/Contexts";

export default function VegetableCategory() {
  // This component currently does not fetch or display any data.
  const { categoryName } = useParams(); // category ID from route
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { token } = useContext(loginContext);

  const slugify = (text) => {
    return text
      .toLowerCase()
      .replace(/&/g, "") // remove &
      .replace(/\s+/g, "-") // replace spaces with -
      .replace(/[^\w-]+/g, "") // remove non-word characters
      .replace(/--+/g, "-") // replace multiple - with single -
      .trim();
  };

  useEffect(() => {
    axios
      .get(`${Url}api/product/get-all-products`)
      .then((res) => res.data)
      .then((finalRes) => {
        const filteredProducts = finalRes.filter(
          (product) =>
            product.productCategory &&
            slugify(product.productCategory.categoryName) ===
              slugify(categoryName)
        );
        setProducts(filteredProducts);
        // console.log(filteredProducts);
      });
  }, [categoryName]);

  let addProducts = (product) => {
    if (
      !product ||
      !product.productImage ||
      !Array.isArray(product.productImage) ||
      product.productImage.length === 0
    ) {
      console.error("Invalid product data:", product);
      return;
    }

    const cartItem = {
      productId: product._id,
      productName: product.productName,
      productImage: product.productImage[0],
      productPrice: product.productPrice,
      offerPrice: product.offerPrice,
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
    <>
      <Header />
      <section className="p-6 w-full">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-2xl font-bold mb-6">{categoryName}</h1>
          <div className="grid lg:grid-cols-5 grid-cols-2 lg:gap-6 gap-3 flex-wrap mt-3">
            {products.length === 0 ? (
              <p className="text-gray-600">
                No products found in this category.
              </p>
            ) : (
              products.map((product, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 hover:shadow-lg transition"
                >
                  <NavLink to={`/product-detail/${product._id}`}>
                    <img
                      src={product.productImage[0]}
                      alt={product.productName}
                      className="h-36 w-full object-contain mb-3"
                    />
                    <h2 className="font-bold text-gray-700 ">
                      {product.productName}
                    </h2>
                  </NavLink>
                  <p>
                    <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
                    <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
                    <FontAwesomeIcon className="text-[#499f49]" icon={faStar} />
                    <FontAwesomeIcon
                      className="text-[#499f49]"
                      icon={faStarHalf}
                    />
                    (3.5)
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="line-through text-gray-400  lg:text-[18px] text-[15px] ">
                        ₹ {product.productPrice}
                      </p>
                      <p className="text-[#5c945c] block  font-bold lg:text-[18px] text-[15px] mr-[5px]">
                        ₹ {product.offerPrice}
                      </p>
                    </div>
                    <div>
                      <button
                        onClick={() => addProducts(product)}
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
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
