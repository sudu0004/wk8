import { createContext, useContext, useState } from "react";
import api, { setAuthToken } from "../services/api";

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const login = async (email, password) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

     const { token: receivedToken, user: userData } = response.data;

      setAuthToken(receivedToken);
     setToken(receivedToken);
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name, email, password) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      const { token: receivedToken, user: userData } = response.data;

      setAuthToken(receivedToken);
      setToken(receivedToken);
      setUser(userData);

      return userData;
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {

    setAuthToken(null);


    setToken(null);


    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,

        isAuthenticated: Boolean(token),
      }}
    >
      {/* Render the child components inside the authentication provider. */}
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
 return context;
};
