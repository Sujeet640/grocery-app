import React, { useContext, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";

import addressImage from "../Image/add_address_image.svg";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { loginContext } from "../ContextApi/Contexts";

export default function Address() {
  let navigate = useNavigate();
  const {token} = useContext(loginContext)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const decoded = JSON.parse(atob(token.split(".")[1]));
    const userId = decoded._id || decoded.id || decoded.userId;

    const dataToSend = {
      ...formData,
      userId, // Add userId to form data
    };

    axios
      .post(`${Url}api/address/add-address`, dataToSend)
      .then((res) => res.data)
      .then((final) => {
        alert(final.message)
        navigate('/add-to-cart');
      });

    // You can send `formData` to your backend here
  };
  return (
    <>
      <Header />
      <section className="w-full lg:py-[50px] p-[20px]">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[45%_45%] gap-6 grid-cols-1 justify-between">
          <div>
            <h1 className="text-[30px] mb-[30px]">
              Add Shipping{" "}
              <span className="text-green-500 font-bold">Address</span>
            </h1>
            <form className="space-y-3 mt-6 text-sm" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="First Name"
                  required
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="Last Name"
                  required
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>

              <input
                className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                placeholder="Email address"
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                placeholder="Street"
                required
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="City"
                  required
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="State"
                  required
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="Zip code"
                  required
                  type="number"
                  name="zipcode"
                  value={formData.zipcode}
                  onChange={handleChange}
                />
                <input
                  className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                  placeholder="Country"
                  required
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                />
              </div>

              <input
                className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
                placeholder="Phone"
                required
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <button
                type="submit"
                className="w-full mt-6 bg-green-600 text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase"
              >
                Save address
              </button>
            </form>
          </div>
          <div className="flex justify-end">
            <img src={addressImage} alt="" className="w-fit" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
