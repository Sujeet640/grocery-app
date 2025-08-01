import React, { useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";

export default function Contact() {
  let [errors, setErrors] = useState({});

  let [allInput, setAllInput] = useState({
    
    userName: "",
    phoneNumber: "",
    email: "",
    message: "",
  });

  let inputValue = (event) => {
    let obj = { ...allInput };
    obj[event.target.name] = event.target.value;
    setAllInput(obj);

    setErrors((prev) => ({ ...prev, [event.target.name]: "" }));
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    let newErrors = {};

    if (!allInput.userName.trim()) {
      newErrors.userName = "name is required.";
    }

    if (!allInput.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^\d{10}$/.test(allInput.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be exactly 10 digits.";
    }

    if (!allInput.email.trim()) {
      newErrors.email = "email is required.";
    }

    if (!allInput.message.trim()) {
      newErrors.message = "message is required.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setTimeout(() => {
        setErrors({});
        alert("Form submited successfully!");
        setAllInput({
          userName: "",
          phoneNumber: "",
          email: "",
          message: "",
        });
      }, 2000);
    }
  };

  return (
    <>
      <Header />
      <section className="w-full lg:py-[30px] p-[20px] ">
        <div className="max-w-[1140px] mx-auto p-5  rounded-[10px]    ">
          <h1 className=" text-[28px] font-bold  text-center text-gray-600  ">
            Contact Us
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-7 items-center ">
            {/* Left: Contact Info */}
            <div className="space-y-6">
              <div className=" p-4">
                <h3 className="text-lg font-semibold mb-2">📍 Address</h3>
                <p>
                  Farmers Market Pvt. Ltd.
                  <br />
                  123 Green Lane, Near City Mall,
                  <br />
                  Begusarai, India – 848202
                </p>
                <h3 className="text-lg font-semibold mb-2 mt-4 ">📞 Phone</h3>
                <p>
                  +91 0000000000
                  <br />
                  Mon – Sat: 9 AM – 8 PM
                </p>
                <h3 className="text-lg font-semibold mb-2 mt-4 ">📧 Email</h3>
                <p>support@farmersmarket.in</p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="p-6 border rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold mb-3 text-center">
                Get in Touch
              </h3>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    className="w-full border rounded-lg px-4 py-2"
                    name="userName"
                    onChange={inputValue}
                    value={allInput.userName}
                  />
                  {errors.userName && (
                    <p className="text-red-700">{errors.userName}</p>
                  )}
                </div>
                <div>
                  <label className="block mb-1 font-medium">Phone Number</label>
                  <input
                    type="text"
                    className="w-full border rounded-lg px-4 py-2"
                    name="phoneNumber"
                    onChange={inputValue}
                    value={allInput.phoneNumber}
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-700">{errors.phoneNumber}</p>
                  )}
                </div>
                <div>
                  <label className="block mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    className="w-full border rounded-lg px-4 py-2"
                    name="email"
                    onChange={inputValue}
                    value={allInput.email}
                  />
                  {errors.email && (
                    <p className="text-red-700">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block mb-1 font-medium">Message</label>
                  <textarea
                    className="w-full border rounded-lg px-4 py-2"
                    name="message"
                    onChange={inputValue}
                    value={allInput.message}
                    rows="4"
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-700">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
