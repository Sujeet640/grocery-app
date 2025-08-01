import React from "react";
import Header from "../Common/Header";
import Category from "./Category";
import Footer from "../Common/Footer";

export default function About() {
  return (
    <>
      <Header />
      <section className="w-full lg:py-[30px] p-[20px] ">
        <div className="max-w-[1320px] mx-auto    ">
          <Category />
          <div className="py-4">

          <h1 className="text-gray-800 text-[28px] font-bold mt-5 text-center">About Us</h1>
          <h2 className="text-center text-[20px] font-semibold ">India’s Favorite Online Shopping Platform</h2>
          <p className="font-bold mt-3">Farmers Market – Khet ki sudhata aapke ghar tak</p>
          <p className="text-gray-600 text-[17px] leading-7  mt-3">
            At Farmers Market, we bring you the pure essence of the farms —
            fresh, natural, and wholesome. Our journey started with a simple
            mission: to deliver the goodness of the farm directly to your
            doorstep. We work closely with farmers and trusted suppliers to
            ensure that every product you receive is packed with freshness,
            nutrition, and love. Whether it’s farm-fresh vegetables, juicy
            fruits, or essential groceries, we believe that quality should never
            be compromised. With a wide variety of carefully selected products,
            fast delivery, and affordable prices, Farmers Market promises to
            make your everyday shopping healthy, easy, and delightful.
          </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
