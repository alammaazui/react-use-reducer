import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AuthContext from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";
function AppOld() {

   console.log(useAuth())

   function test ( ){

      console.log(useAuth())

   }

  //  test()
  return <>
    <button onClick={()=>{test()}}>click test</button>
        {/* <h1>
          <h1>
            <h1>
              <h1>
    <AuthContext >
                <h1>
                  <h1>
                     {user ,setUser}= useAuth()
                  </h1>
                </h1>
    </AuthContext>
              </h1>
            </h1>
          </h1>
        </h1> */}
  </>;
}

export default AppOld;
