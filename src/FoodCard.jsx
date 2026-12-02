import React from "react";
import ReactDom from "react-dom"
import './FoodCard.css';

function FoodCard(){
    return(
        <>
        <div className="foodCards">
        <div className="cardsHeading">
            <p>CUSTOMER FAVOURITES</p>
            <h2>Popular dishes</h2>
        </div>
    
        <div className="foodItems">

            <div className="foodItem">
                <img src="https://media.istockphoto.com/id/187248625/photo/pepperoni-pizza.webp?a=1&b=1&s=612x612&w=0&k=20&c=clncU414Y_vfH-OoUqiwy5AnZRwBpeSehVqJkD9SvKU=" alt="random"/>

                <div className="foodDetails">
                    <h4>Margherita Pizza</h4>
                    <p style={{color:"orange",fontWeight:"bold",fontSize:"18px"}}>₹249</p>
                </div>

                <p className="description">Classic Cheese&tomato</p>

                <div className="foodDetails">
                <p>⭐ 4.5</p>
                <p>25-30 min</p>
            </div>
        </div>

            <div className="foodItem">
                <img src="https://images.unsplash.com/photo-1757834787931-ddd70f3379a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
                
            <div className="foodDetails">
                <h4>Cheese Burger</h4>
                <p style={{color:"orange",fontWeight:"bold",fontSize:"18px"}}>₹149</p>
           </div>

                <p className="description">Juicy and full of flovour</p>
                
                <div className="foodDetails">
                <p>⭐ 4.3</p>
                <p>20-25 min</p>
               </div>
            </div>

            <div className="foodItem">
                <img src="https://media.istockphoto.com/id/1052349782/photo/delicious-homemade-biryani-with-chicken-onion-lemon-spices-and-cilantro-close-up-horizontal.jpg?s=612x612&w=0&k=20&c=-fZsIa2B4gk9JCABOO1jUfAca61ovRqMCCKMFTl7UOM="/>
                
                <div className="foodDetails">
                <h4>Chicken Biryani</h4>
                <p style={{color:"orange",fontWeight:"bold",fontSize:"18px"}}>₹299</p>
            </div>

            <p className="description">Aromatic dum biryani</p>
            <div className="foodDetails">
                <p>⭐ 4.9</p>
                <p>30-35 min</p>
            </div>
         </div>

            <div className="foodItem">
                <img src="https://images.unsplash.com/photo-1654796605330-8a1248a2cb07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
                
                <div className="foodDetails">
                    <h4>Chocolate Brownie</h4>
                    <p style={{color:"orange",fontWeight:"bold",fontSize:"18px"}}>₹99</p>
                </div>
                <p className="description">Rich and fudgy delight</p>
                <div>
                <p>⭐ 4.6</p>
                <p>15-20 min</p>
            </div>
            </div>

        </div>
        </div>

        </>
    )
}

export default FoodCard;