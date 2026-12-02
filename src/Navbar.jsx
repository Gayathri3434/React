import React from "react";
import ReactDom from "react-dom"
import './Navbar.css'

function Navbar(){
    return(
        <>
        <div className="navbar">
  
        <nav className="navContent">
           <h1>FullSatck Foodie <span style={{color:"coral"}}>Hub.</span></h1>
            <ul>
                <li>Home</li>
                <li>Menu</li>
                <li>Offer</li>
                <li>About</li>
            </ul>
           </nav>
        <button style={{background:"orange",borderRadius:"10px",width:"120px",height:"30px"}}>Login</button>
    </div>
        </>
    )
}

export default Navbar;