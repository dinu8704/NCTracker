import { createContext, useContext, useState } from "react";
import { setCurrentUserName, setCurrentFullName, setCurrentEmailID, setCurrentRole, getCurrentUserName } from "@/services/GetSetMethods";

interface AuthContextType {
  userName: string;
  login: (name: string) => void;
  logout: () => void;
}

// Give createContext an initial *default value*
const AuthContext = createContext<AuthContextType>({
  userName: "",
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserName] = useState(getCurrentUserName() || "");

  const login = (obj: any) => {
    setCurrentUserName(obj.UserName);
    setCurrentFullName(obj.FullName);
    setCurrentEmailID(obj.EmailID);
    setCurrentRole(obj.role);
    // sessionStorage.setItem('userName', obj.UserName);
    // sessionStorage.setItem('adminFullName', obj.FullName);
    // sessionStorage.setItem('adminEmailID', obj.EmailID);
    // sessionStorage.setItem('role', obj.role);
    setUserName(obj.UserName);
  };

  const logout = () => {
    sessionStorage.removeItem('userName');
    sessionStorage.clear();
    setUserName("");
  };

  return (
    <AuthContext.Provider value={{ userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
