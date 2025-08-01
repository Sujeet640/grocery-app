import React from "react";
import logo from "../Image/logo.png";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <section className="w-full lg:py-[40px] p-[20px] bg-[#EDF8F3] ">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid lg:grid-cols-[30%_50%]  justify-between items-center ">
            <div className="w-full">
              <img src={logo} className="w-[100px]" alt="" />
              <p className="text-[15px] leading-6 font-semibold text-gray-600 ">
              Farmer's – Khet ki taazgi aur sheher ki tezi ka perfect blend. Fresh, fast, aur exceptionally reliable groceries, aapki har zarurat ke mutabik.
              </p>
            </div>

            <div className="w-full grid lg:grid-cols-3 grid-cols-2 gap-5">
              <div className=" p-2  ">
                <h1 className="font-bold text-[18px] mb-2 "> Quick links</h1>
                <ul className="text-gray-600 font-semibold text-[15px]">
                  <li className="mb-1">
                    <NavLink to={'/'} className='cursor-pointer'>Home</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink to={'/about-us'} className='cursor-pointer'>About us</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink to={'/contact-us'}  className='cursor-pointer'>Contact us</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Faq</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Best Sellers</NavLink>
                  </li>
                </ul>
              </div>
              <div className=" p-2  ">
                <h1 className="font-bold text-[18px] mb-2 ">Need Help?</h1>
                <ul className="text-gray-600 font-semibold text-[15px]">
                  <li className="mb-1">
                    <NavLink className='cursor-pointer'>Delivery Information</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Return & Refund Policy</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Payment Methods</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Track your Order</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Contact Us</NavLink>
                  </li>
                </ul>
              </div>
              <div className=" p-2  ">
                <h1 className="font-bold text-[18px] mb-2 "> Follow Us</h1>
                <ul className="text-gray-600 font-semibold text-[15px]">
                  <li className="mb-1">
                    <NavLink className='cursor-pointer'>Instagram</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Twitter</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Facebook</NavLink>
                  </li>
                  <li className="mb-1">
                    <NavLink  className='cursor-pointer'>Youtube</NavLink>
                  </li>
                 
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-[20px] border-t-2 text-center border-gray-400 ">
          <p className="text-gray-600 text-[18px] font-semibold pt-5">Copyright 2025 &copy; Farmers.com All Right Reserved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
