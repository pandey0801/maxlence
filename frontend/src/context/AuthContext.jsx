import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [accessToken, setAccessToken] = useState(

    localStorage.getItem("accessToken") || null

  );

  const login = (token, userData) => {

    localStorage.setItem("accessToken", token);

    setAccessToken(token);

    setUser(userData);

  };

  const logout = () => {

    localStorage.removeItem("accessToken");

    setAccessToken(null);

    setUser(null);

  };

  return (

    <AuthContext.Provider
      value={{
        user,
        accessToken,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>

  );

};