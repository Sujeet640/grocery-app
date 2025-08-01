// context/ContexApi.jsx

import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const AdminContext = createContext();

export default function ContexApi({ children }) {
  const [adminLogin, setAdminLogin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVerifyUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setAdminLogin(null);
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://127.0.0.1:5000/api/admin/verify", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 200) {
          setAdminLogin(res.data.admin);
        } else {
          setAdminLogin(null);
        }
      } catch (err) {
        setAdminLogin(null);
      } finally {
        setLoading(false);
      }
    };

    fetchVerifyUser();
  }, []);

  const login = (adminData) => {
    setAdminLogin(adminData);
  };

  const logOut = () => {
    setAdminLogin(null);
    localStorage.removeItem('token');
  };

  return (
    <AdminContext.Provider value={{ adminLogin, loading, login, logOut }}>
      {children}
    </AdminContext.Provider>
  );
}
