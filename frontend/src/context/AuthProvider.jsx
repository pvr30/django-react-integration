import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";



const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const storedAuth = localStorage.getItem("auth");
    return storedAuth
      ? JSON.parse(storedAuth)
      : {
          access: null,
          refresh: null,
        };
  });

  const logout = () => {
    localStorage.removeItem("auth");
    setAuth({access: null, refresh: null})  
  }

  useEffect(() => {
    if (auth?.access) {
      localStorage.setItem("auth", JSON.stringify(auth));
    }
  }, [auth]);

  return (
    <AuthContext.Provider value={{ auth, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
