import {createContext, useContext, useEffect, useState} from "react";
const AuthContext = createContext(null);
export function AuthProvider({children}) {
    const [user, setUser] = useState(localStorage.getItem("user"));
    
    function login(username, password) {
        if (username === "TungTungSahur" && password === "ITIS3135") {
            setUser(username);
            localStorage.setItem("user", username);
            return true;
        } else {
            return false;

        }
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("user");
    }
    return (
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}