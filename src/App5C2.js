import React, { useState } from "react";
function App5C2() {
    const [isLoggedIn, setIsLoggedIn]=useState(false);
    const handleLogin=()=> setIsLoggedIn(true);
    const handleLogout=()=> setIsLoggedIn(false);

    return(
        <div style={{textAlign:"center",marginTop:"100px"}}>
         <h1>{isLoggedIn ? "Welcome Back!" : "Please Log In"}</h1>  
         {isLoggedIn?(
            <button onClick={handleLogout} style={{padding:"10px20px"}}>
                Logout
            </button>
         ):(
            <button onClick={handleLogin} style={{padding:"10px20px"}}>
                Login
            </button>
         )} 
        </div>
    );
}

export default App5C2;