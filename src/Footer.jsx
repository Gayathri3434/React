import React from "react";
import ReactDom from "react-dom"
import './Footer.css'

function Footer(){
    return(
        <>
        <div className="footer">
            <div className="footerBrand">
                <h2>FullStack Foodie<span>Hub.</span></h2>
                <p>Bringing happiness to your table,one meal at a time.</p>
            </div>
           <div className="footerExplore">
            <h3>Explore</h3>
            <p style={{color:"gray",marginTop:"10px"}}>Home · Menu  · Offers</p>
            </div>
            <div className="footerContact">
               <h3>Contact</h3>
               <p>fullstack@foodiehub.com</p>
               <p>+91 98765 43210</p>
           </div>
        </div>
        </>
    )
}
export default Footer;