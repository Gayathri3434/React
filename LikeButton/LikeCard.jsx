import React,{useState} from "react";
import "./likeCard.css"

function LikeCard() {
    let[like,setLike]=useState("🤍")
    let[count,setCount]=useState(0);
   let handleLike=()=>{setLike(like==="🤍" ? "❤️" :"🤍");
    setCount(like==="🤍" ? 1 : 0)
   }
  return (
 <div className="container">
      <div className="header">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjrJzmCpsrGWZRMogvAQ4yn1sjwz_SmgcNU-FLjTv7Rw&s=10" alt="random"/>
        <h3 style={{color:"white"}}>Hero</h3>
      </div>

      <div className="image"> 
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ7feJ7mYNlKBYqQjuidzWvR6sIt4RlQ0hWCvmRsVJcA&s=10" alt="random" />
      </div>
      <div className="like" onClick={handleLike}> 
         {like} {count} like</div>
        <p className="caption"><b>Caption :</b>One Kind smile can change someone's entire day</p>   
 </div>
  );
}

export default LikeCard
