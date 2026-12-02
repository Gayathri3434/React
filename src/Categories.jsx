import React from "react";
import ReactDom from "react-dom"
import './Categories.css'

function Categories(){
     return(
        <>
        <div className="categories">
            <div className="categoryHeading">
            <div> 
            <p>EXPLORE</p>
            <h1>Browser by category</h1>
       </div>
            <span>Something delicious for every craving.</span>
        </div>
            <div className="categoryCards">
                <div className="card">
                    <h2>🍕</h2>
                    <p>Pizza</p>
                </div>
                <div className="card">
                    <h2>🍔</h2>
                    <p>Burgers</p>
                </div>
                <div className="card">
                    <h2>🍛</h2>
                    <p>Biryani</p>
                </div>
                <div className="card">
                    <h2>🍨</h2>
                    <p>Desserts</p>
                </div>
            </div>
       </div> 
        </>
     )
}

export default Categories