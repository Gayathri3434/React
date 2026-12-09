import React from "react";
import './Cards.css';


export default function PropsEx(movie) {
  return (
    <div className="card">
      <img src={movie.url} alt="random"/>
      <h1>{movie.num}</h1>
    </div>
  )
}
