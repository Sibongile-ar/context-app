import { createContext, useState } from "react";

// 1. Create the context object
export const UserContext = createContext();

// 2. Create a provider
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: "Kyle",
        age: 6
    });

    //function to update contect values
    const updateAge=(newAge) =>{
          setUser({...user, age: newAge})}
    



    return (
        <UserContext.Provider value={{user, updateAge}}>
            {children}
        </UserContext.Provider>
    );
};