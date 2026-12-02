import React from "react";
import ReactDom from "react-dom"
import './Banner.css';

function Banner(){
    return(
        <>
    <div id="banner">
        <div className="bannerContent">
            <p>GOOD FOOD,GOOD MOOD</p>
            <h1>Delicious food,delivered to your</h1>
            <p>Discover your favorite meals from the best restaurants around you.</p>
        <div className="searchBar">
            <span>⌕</span>
            <input type="text" placeholder="Search your favorite food..."></input>
            <button>Search</button>
        </div>
    </div>
        <div className="bannerImg">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy6dPXuD--db1_t1S0Lc8UrJ7m4hL0t2ngKEOCD6ucbw&s=10" alt="Delicious"/>
        </div>
    </div>
        </>
    )
}
export default Banner;