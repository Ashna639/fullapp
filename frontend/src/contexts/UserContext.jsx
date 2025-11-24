import { createContext, useEffect, useState } from "react";

export const UserContext = createContext()


export const UserProvider = ({children}) => {

    const [user,setUser] = useState(null)
    const [token,setToken] = useState(JSON.parse(localStorage.getItem('token') || null))

    useEffect(() => {
        localStorage.setItem('token',JSON.stringify(token))
    },[token])

    const logout = () => {
        setToken(null)
    }
    
    

    return <UserContext.Provider value={{user,setUser,token,setToken,logout}}>
        {children}
    </UserContext.Provider>
}

