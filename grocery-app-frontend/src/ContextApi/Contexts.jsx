import axios from "axios";
import Cookies from "js-cookie";
import React, { createContext, useEffect, useState } from "react";
import { Url } from "../BaseUrl/Url";
export let loginContext = createContext();

export default function Contexts({ children }) {
  let tokenC = Cookies.get("token");
  let [token, setToken] = useState(tokenC ?? "");
  let [userVerified, setUserVerified] = useState(false);
  let [loading, setLoading] = useState(true);

  //axios.get ${Url}api/web/user/verify

  useEffect(() => {
    Cookies.set("token", token);
  }, [token]);

  useEffect(() => {
    if (token) {
      axios
        .get(`${Url}api/web/user/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setUserVerified(true);
          // console.log("User verified", res.data.id);
        })
        .catch((err) => {
          setUserVerified(false);
          console.error("Verification failed", err);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [token]);

  let obj = { token, setToken, userVerified };

  return <loginContext.Provider value={obj}>{children}</loginContext.Provider>;
}
