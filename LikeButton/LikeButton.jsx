import React,{useState} from "react";
import "./likeButton.css"

export default function LikeButton() {
    let[like,setLike]=useState("🤍")

    let handleChange=()=>{setLike(like==="🤍" ? "❤️" : "🤍")
    }
  return (
    <div className="like-card" >
        <h1>React Like button</h1>
        <p style={{color:"coral", fontSize:"20px"}}>Spread some love💝</p>
        <div className="card" onClick={handleChange}>
          {like}
        </div>
    </div>
  )
}

