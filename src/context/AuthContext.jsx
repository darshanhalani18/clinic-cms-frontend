import { createContext, useContext, useEffect, useState } from "react";
import { getUser, getToken } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (token) {
      const userData = getUser();
      setUser(userData);
    }

    setLoading(false);
  }, []);

  const loginAuth = (userData) => {
    setUser(userData);
  };

  const logoutAuth = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginAuth,
        logoutAuth,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
