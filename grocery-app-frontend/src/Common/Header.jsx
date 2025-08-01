import {
  faBars,
  faCartShopping,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import logo from "../Image/logo.png";
import { NavLink, useLocation } from "react-router-dom";
import { loginContext } from "../ContextApi/Contexts";
import axios from "axios";
import { Url } from "../BaseUrl/Url";

export default function Header() {
  const [open, setOpen] = useState(false);

  const [cartCount, setCartCount] = useState(0);
  const { token, setToken } = useContext(loginContext);

  const updateCartCount = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      const guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];
      const totalQuantity = guestCart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      setCartCount(totalQuantity);
    } else {
      setCartCount(0); // Hide guest cart count if logged in
    }
  };

  useEffect(() => {
    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  // const { token } = useContext(loginContext);

  useEffect(() => {
    const updateCartCount = async () => {
      if (token) {
        try {
          const decodedToken = JSON.parse(atob(token.split(".")[1]));
          const userId =
            decodedToken._id || decodedToken.id || decodedToken.userId;

          const res = await axios.get(`${Url}api/carts/view-cart/${userId}`);
          const cartItems = res.data.cartItems || [];
          const totalQty = cartItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          setCartCount(totalQty);
        } catch (error) {
          if (error.response?.status === 404) {
            // ✅ Gracefully handle when cart is missing
            setCartCount(0);
          } else {
            console.error("Error fetching user cart:", error);
          }
        }
      } else {
        const guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];
        const totalQty = guestCart.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        setCartCount(totalQty);
      }
    };

    updateCartCount();

    const handleCartUpdated = () => updateCartCount();
    window.addEventListener("cartUpdated", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
    };
  }, [token]);

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-1 border-b border-gray-300 bg-white relative transition-all">
        <NavLink to={"/"}>
          <img className="h-[80px]" src={logo} alt="Logo" />
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center gap-8">
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about-us"}>About</NavLink>
          <NavLink to={"/products"}>Product</NavLink>

          <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
            <input
              className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Search products"
            />
            <FontAwesomeIcon icon={faSearch} className="text-gray-500" />
          </div>

          <div className="relative cursor-pointer">
            <NavLink to={"/add-to-cart"}>
              <FontAwesomeIcon className="text-[20px]" icon={faCartShopping} />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-green-500 w-[18px] h-[18px] rounded-full">
                {cartCount || 0}
              </button>
            </NavLink>
          </div>
          {token !== "" && token !== undefined ? (
            <>
              <div className="relative group">
                <img 
                  className="w-10 cursor-pointer"
                  alt="Profile"
                  src={logo}
                />

                <ul className="absolute top-12 right-0 hidden group-hover:block bg-white shadow-lg border border-gray-200 py-2 w-36 rounded-md text-sm z-50">
                  <li className="p-2 pl-4 hover:bg-gray-100 cursor-pointer">
                    <NavLink to={"/my-order"}>My Orders</NavLink>
                  </li>

                  <li className="p-2 pl-4 hover:bg-gray-100 cursor-pointer">
                    <NavLink onClick={() => setToken("")}>
                      <button>Log Out</button>
                    </NavLink>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <NavLink to={"/login"}>Log in</NavLink>
              <NavLink to={"/signup"}>Sign up</NavLink>
            </>
          )}
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="sm:hidden"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        {/* Mobile Menu */}
        <div
          className={`${
            open ? "flex" : "hidden"
          } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}
        >
          <a href="#" className="block">
            Home
          </a>
          <a href="#" className="block">
            About
          </a>
          <a href="#" className="block">
            Contact
          </a>
          <button
            className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
        </div>
      </nav>
    </>
  );
}
