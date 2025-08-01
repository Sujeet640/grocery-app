import React, { useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { NavLink, useNavigate } from "react-router-dom";
import { loginContext } from "../ContextApi/Contexts";
import { Url } from "../BaseUrl/Url";
import axios from "axios";

export default function Login() {
  let [apiRes, setapiRes] = useState("");
  let navigator = useNavigate();
  let { token, setToken } = useContext(loginContext);
  let [checkStatus, setCheckStatus] = useState(false);
  let [error, setError] = useState("");

  let loginSystem = (event) => {
    event.preventDefault();
    if (checkStatus) {
      let userObj = {
        email: event.target.email.value,
        password: event.target.password.value,
        // conPassword:event.target.conPassword.value,
      };
      axios
        .post(`${Url}api/web/user/login`, userObj)
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status == 0) {
            setapiRes(finalRes.message);
          } else {
            setToken(finalRes.token);
          }
        });
    } else {
      setError("please select the checkbox");
      setTimeout(() => {
        setError("");
      }, 2000);
    }
  };

  useEffect(() => {
    if (token !== undefined && token !== "") {
      navigator("/");
    }
  });
  return (
    <>
      <Header />
      <div className="w-full lg:py-[100px] px-[20px] lg:px-0 py-[50px] ">
        <div className="max-w-[1320px] mx-auto  flex justify-center items-center ">
          <div className="shadow-[0px_0px_3px_0px_gray] rounded-[5px] p-[25px] w-[450px] ">
            <h1 className=" text-[25px] font-bold ">Log in to your account</h1>
            <form action="" onSubmit={loginSystem}>
              {apiRes}
              <div className="mt-[20px]">
                <label className="font-bold text-[14px]" htmlFor="">
                  Your email
                </label>
                <input
                  className="w-full border-[1px] rounded-[10px] pl-[10px] bg-gray-50 h-[45px] mt-[10px] border-gray-500 outline-none text-[15px] "
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                />
              </div>
              <div className="mt-[20px]">
                <label className="font-bold text-[14px] " htmlFor="">
                  Password
                </label>
                <input
                  className="w-full border-[1px] rounded-[10px] pl-[10px] bg-gray-50 h-[45px] mt-[10px] border-gray-500 outline-none text-[15px] "
                  type="password"
                  name="password"
                  placeholder="........"
                />
              </div>
              <p className="text-red-900 mt-2 ">{error}</p>
              <div className="flex items-center gap-[10px] mt-[20px]">
                <input
                  className="w-[15px] h-[15px]"
                  type="checkbox"
                  name=""
                  id=""
                  onChange={() => setCheckStatus(!checkStatus)}
                />
                <p>Remember Me</p>
              </div>
              <button className="bg-gray-300 trxt-[17px] text-black font-bold mt-[20px] w-full py-[10px] rounded-[10px] ">
                Sign In
              </button>
              <p className="mt-[15px] text-[14px] text-gray-300 ">
                Don’t have an account yet?
                <NavLink to={"/signup"}>
                  <button className="ml-[5px] font-bold text-gray-400 ">
                    Sign Up
                  </button>
                </NavLink>
              </p>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
