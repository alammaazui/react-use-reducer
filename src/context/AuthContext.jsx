import { createContext, useContext, useState } from "react"

const authentication_context = createContext()


export default function AuthContext ({children}){

    const [user, setUser] = useState({email : "" ,role :"" ,authToken :""})


    // console.log("prop children values  : ",children);
    return(
        <authentication_context.Provider value={{user,setUser}} >
            {children}
        </authentication_context.Provider>
    )

}

export const  useAuth = function (){

    const {user,setUser} = useContext(authentication_context)

    return {user,setUser}
} 