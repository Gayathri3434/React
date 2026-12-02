import React from "react";
import ReactDom from "react-dom"
import "./Offers.css";

function Offers(){
    return(
        <>
        <div className="offers">
            <div className="offerContent">
            <p style={{color:"coral",marginBottom:"10px"}}>LIMITED TIME OFFER</p>
            <h1>Good food deserves a great deal!</h1>
            <p style={{color:"white"}}>Enjoy 20% OFF on your first order</p>
            <button>Use code:FIRST20</button>
        </div>

        <div className="offerBadge">
            <h1>20%</h1>
            <p>OFF</p>
        </div>
    </div>
        </>
    )
}
export default Offers