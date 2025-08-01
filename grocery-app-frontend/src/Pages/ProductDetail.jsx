import React, { useCallback, useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartArrowDown,
  faMinus,
  faPlus,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { loginContext } from "../ContextApi/Contexts";
import { addToGuestCart, addToUserCart } from "../Utils/CartHelper";

export default function ProductDetail() {
  const slugify = (text) => {
    return text
      .toLowerCase()
      .replace(/&/g, "") // remove &
      .replace(/\s+/g, "-") // replace spaces with -
      .replace(/[^\w-]+/g, "") // remove non-word characters
      .replace(/--+/g, "-") // replace multiple - with single -
      .trim();
  };
  const { id: getData } = useParams();
  const [allProducts, setAllProducts] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [mainImage, setMainImage] = useState("");
  const [multipleImages, setMultipleImages] = useState([]);

  // Fetch main product
  useEffect(() => {
    axios
      .get(`${Url}api/product/get-all-products`)
      .then((res) => {
        const product = res.data.find((item) => item._id === getData);
        if (product) {
          setAllProducts(product);
          setMainImage(product.productImage?.[0] || "");
          // Set the first image as the main image
          setMultipleImages(product.productImage || []); // Set remaining images as multiple images
          // setMultipleImages(product.productImage || []);
        }
        // console.log(product);
        else console.error("Product not found");
      })
      .catch((error) => console.error("Error fetching product data:", error));
  }, [getData]);

  // Fetch related products
  useEffect(() => {
    if (!allProducts?.productCategory?.categoryName) return;

    axios
      .get(`${Url}api/product/get-all-products`)
      .then((res) => {
        const related = res.data.filter(
          (item) =>
            item.productCategory?.categoryName ===
            allProducts.productCategory.categoryName
        );
        setRelatedProducts(related);
        // console.log(related);
      })
      .catch((error) =>
        console.error("Error fetching related products:", error)
      );
  }, [allProducts]);

  let { token } = useContext(loginContext);

  const addToCartProduct = useCallback(() => {
  const cartItem = {
    productId: allProducts._id,
    productName: allProducts.productName,
    productImage: allProducts.productImage[0],
    productPrice: allProducts.productPrice,
    offerPrice: allProducts.offerPrice,
    quantity: quantity, // ✅ latest quantity
  };

  console.log("Sending quantity:", quantity); // ✅ confirm karo

  if (token) {
    addToUserCart(cartItem, token);
  } else {
    addToGuestCart(cartItem);
  }

  alert("Product added to cart successfully!");
}, [quantity, allProducts, token]);

  return (
    <>
      <Header />
      <section className="max-w-[1320px] mx-auto lg:py-[50px] p-[20px] grid lg:grid-cols-2 gap-5">
        {/* Product Image Section */}
        <div className="p-4">
          <p className="text-gray-500 mb-4">
            <NavLink to="/">
              <span className=" text-[#191111d0] text-[18px]">Home</span> /
            </NavLink>
            <NavLink to={"/products"}>
              <span className="ml-2 text-[#191111d0] text-[18px]">
                {" "}
                Products
              </span>{" "}
              /
            </NavLink>
            <NavLink
              to={`/products/${slugify(
                allProducts?.productCategory?.categoryName || ""
              )}`}
            >
              <span className="ml-2 text-[#191111d0] text-[18px]">
                {allProducts?.productCategory?.categoryName}
              </span>{" "}
              /
            </NavLink>

            <span className="text-green-400 text-[18px] ml-2">
              {allProducts?.productName}
            </span>
          </p>
          <div className="grid grid-cols-[30%_65%] gap-4">
            {/* Sub Images */}
            <div className="text-center">
              {multipleImages?.map((img, index) => (
                <div
                  key={index}
                  className="p-1.5 border rounded-md mb-5 last:mb-0"
                  onClick={() => setMainImage(img)} // 👈 Add this line
                  style={{ cursor: "pointer" }} // Optional: make it look clickable
                >
                  <img
                    src={img}
                    alt={`Product ${index}`}
                    className="w-[80px] h-auto mx-auto"
                  />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="border rounded-md">
              {mainImage && (
                <img
                  src={mainImage}
                  alt="Main Product"
                  className="w-[250px] mx-auto h-auto"
                  onClick={() => setMainImage(mainImage)} // This can be used to open a modal or do nothing
                  style={{ cursor: "pointer" }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="border rounded-md p-3">
          <h1 className="text-[35px] mb-1">{allProducts?.productName}</h1>
          <h2 className="text-[15px] text-gray-400 line-through">
            MRP ₹ {allProducts?.productPrice}
          </h2>
          <h2 className="text-[20px] font-bold">
            MRP ₹ {allProducts?.offerPrice}
          </h2>
          <span className="text-[12px] text-gray-400">
            (inclusive of all taxes)
          </span>

       

          {/* Description */}
          <div className="mt-3">
            <span className="text-[18px] font-bold">About Product</span>
            <ul className="list-disc pl-5 text-sm text-gray-700 font-sans mt-2">
              {allProducts?.productDescription
                ?.split("\r\n")
                .map((line, index) => (
                  <li key={index} className="text-[16px] leading-6 mb-1">
                    {line}
                  </li>
                ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex gap-5">
            <button
              onClick={addToCartProduct}
              className="bg-gray-200 px-10 py-3 text-[17px] rounded hover:bg-gray-300"
            >
              Add to Cart
            </button>
            <button className="bg-green-500 px-10 py-3 text-white text-[17px] rounded hover:bg-green-600">
              Buy now
            </button>
          </div>
        </div>

        {/* Related Products */}
        <div className="lg:col-span-2 mt-10">
          <h1 className="text-2xl font-semibold mb-4">Related Products</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {relatedProducts.map((product) => (
              <RelatedProduct key={product._id} value={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

// ----------------------
// Related Product Card
// ----------------------

function RelatedProduct({ value }) {
  if (!value || !value.productImage?.length) return null;

  let { token } = useContext(loginContext);

  let addToCartProduct = () => {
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
    <div className="group p-4 border rounded-md hover:shadow-md transition">
      <NavLink to={`/product-detail/${value._id}`} className="block">
        <img
          src={value.productImage[0]}
          alt="Product"
          className="h-[150px] mx-auto object-contain group-hover:scale-110 transition-transform"
        />
      </NavLink>
      <h1 className="text-gray-600 text-[15px] font-bold mt-2">
        {value.productCategory?.categoryName}
      </h1>
      <p className="font-bold text-gray-700">{value.productName}</p>
      <p>
        <FontAwesomeIcon className="text-[#499f49]" icon={faStar} /> (4)
      </p>
      <div className="flex justify-between items-center mt-2">
        <div>
          <span className="line-through text-gray-400 text-[15px]">
            ₹{value.productPrice}
          </span>
          <span className="text-[#5c945c] block font-bold text-[15px]">
            ₹{value.offerPrice}
          </span>
        </div>
        <button
          onClick={addToCartProduct}
          className="text-[#346234] border-2 py-1.5 px-3 text-[12px] rounded bg-[#98c298]"
        >
          <FontAwesomeIcon
            icon={faCartArrowDown}
            className="text-[#499f49] text-[12px] mr-2"
          />
          Add
        </button>
      </div>
    </div>
  );
}
