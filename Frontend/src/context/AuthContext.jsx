import React, { createContext, useState, useEffect, useContext } from 'react';
import Api from '../api/axios';


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await Api.get("/user/get-me");
        if (response.data.success) {
          setUser(response.data.user);
        }
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error(error);
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async () => {
    try {
      const res = await Api.get("/user/get-me");
      setUser(res.data.user);
    } catch (error) {
      console.error(error);
    }
  };

const logout = async () => {
    try {
      // Best practice: Tell the backend to clear the cookie
      await Api.post("/user/logout");
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      // Always clear local state
      setUser(null);
      // window.location.href = "/login";
    }
  };

  return (
  <AuthContext.Provider value={{ user, login, logout, loading }}>
    {children}
  </AuthContext.Provider>
  );
};

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
