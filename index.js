// // creating the element

// let elem=document.createElement("h1");

// // adding content to elelment

// elem.innerText="Welcome to react using index.js--DOM Manipulation"

// // accessing div element--->which has id root
// document.getElementById("root").appendChild(elem);

//------second way using react and react dom

// let React=require("react");
// let ReactDOM=require("react-dom"); //render()
// ReactDOM.render(<h1>Welcome to react by using react and react-dom</h1>,document.getElementById("root"),()=>{
//   console.log("I am callback function");
// });

//-------converting Es6
// import React from "react";
// import ReactDOM from "react-dom"

// ReactDOM.render(<h1>Welcome to react by using react and react-dom</h1>,document.getElementById("root"),()=>{
//   console.log("I am callback function");
// });

//------using createRoot

// import React from "react";
// import ReactDom from "react-dom/client"


// let myRootelem=ReactDom.createRoot(document.getElementById("root")) //---where to show

// myRootelem.render(<h1>Welcome to react using CreateRoot</h1>) //what to show

//------concised version

// ReactDom.createRoot(document.getElementById("root")).render(<h1>Welcome to react using CreateRoot</h1>)

//------Wrapping in array

// ReactDom.createRoot(document.getElementById("root")).render([<h1>Welcome to react using CreateRoot</h1>,
//     <h2>This is the beginning</h2>,
//     <h3>Wrapping multiple elements in array</h3>]
// )

// using div/any other elements
// ReactDom.createRoot(document.getElementById("root")).render(
//     <div>
//         <h1>Welcome to react using CreateRoot</h1>
//         <h2>This is the beginning</h2>
//         <h3>Wrapping multiple elements in array</h3>
//     </div>
// );

// by using fragment tags

// ReactDom.createRoot(document.getElementById("root")).render(
//     <React.Fragment>
//         <h1>Welcome to react using CreateRoot</h1>
//         <h2>This is the beginning</h2>
//         <h3>Wrapping multiple elements in array</h3>
//     </React.Fragment>
// );

// // using empty tags

// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1>Welcome to react using CreateRoot</h1>
//         <h2>This is the beginning</h2>
//         <h3>Wrapping multiple elements in array</h3>
//     </>
// );

//-------using jsx expression
// let myName="Janu"
// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1>Hello Good Morning,{myName}</h1>
//     </>
// );

//-----task---

// let myName="Hero"
// let myName1="Heroine!"
// let coffe=100
// let kfc=300
// let other=600
// let sum=coffe+kfc+other
// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1>Heroine:Hi,{myName}</h1>
//         <h1>Hero:Hello,{myName1}</h1>
//         <p>{myName1}:How much did spend yesterday?</p>
//         <p>{myName}:I spent {coffe}rs on coffe,{kfc} on KFC,and {other}rs on other expenses.</p>
//         <p>{myName1}:okay!Your total are{sum}</p>
//         <p>{myName}Yes,that's correct.I'll try to spend less nex time.</p>
//     </>
// );

//------content editable

// import React from "react";
// import ReactDom from "react-dom/client"

// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1 contentEditable="true">Hello,Good Morning</h1>
//         <h1 contentEditable="false">Hii,Good Morning</h1>

//     </>,
// );

//------adding css to react by using external css

// import React from "react";
// import ReactDom from "react-dom/client"
// import './index.css'
// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1 id="heading">Welcome to react styling</h1>
//        <div className="imgDiv">
//         <img src="https://picsum.photos/200/300" alt="random"/>
//        </div>
//        <p>This is just to learn how to add css.not teaching</p>
//     </>,
// );

// using internal css
// js object--->css object

// import React from "react";
// import ReactDom from "react-dom/client"

// let headingObj={
//     color: "blue",
//     backgroundColor:" rgb(167, 248, 167)",
//     textAlign: "center",
//     fontFamily:" 'Courier New"
// }
// let imgObj={
//     display:"flex",
//     flexDirection:"row",
//     justifyContent:"center",
//     alignItems:"center"
// }
// let paraObj={
//     textAlign:"center",
//     color:"purple",
//     fontSize:"20px"
// }
// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1 style={headingObj}>Welcome to react styling</h1>
//         <div style={imgObj}>
//         <img src="https://picsum.photos/200/300" alt="random"/>
//        </div>
//        <p style={paraObj}>This is just to learn how to add css.not teaching</p>
//     </>,
// );

//----inline css

// ReactDom.createRoot(document.getElementById("root")).render(
//     <>
//         <h1 style={{color:"blue",textAlign:"center",backgroundColor:"green"}}>Welcome to react styling</h1>
//         <div style={{display:"flex",
//                     flexDirection:"row",
//                     justifyContent:"center",
//                     alignItems:"center"}}>

//         <img src="https://picsum.photos/200/300" alt="random" />
//         </div>
//         <p style={{textAlign:"center",color:"purple",fontSize:"20px"}}>React-By using inline css </p>
//     </>    
// );


//------Task-1


import React from "react";
import ReactDom from "react-dom/client"
import './index.css'

let greet=""
let message=""
let emoji=""
let style={}
let bodyStyle={}
const cd=new Date(2026,10,20,18,30,25);
let time=cd.getHours();

if(time>=5 && time<12){
    emoji="🌅"
    greet="Good Morning..☕"
    message="Make today beautiful with your actions.A new day brings new hopes💖."

    style={
        background:"linear-gradient(135deg,#FFE0B2,orange)",
        color:"#2a7614",
        padding:"10px"
    };
    bodyStyle={
        background:"linear-gradient(red,orange)",
        color: "white"
    };
}
else if(time>=12 && time<17){
    emoji="☀️"
    greet="Good afternoon..🌤️" 
    message="Small steps lead to big achievements.🎉🎗️"

    style={
        background:"linear-gradient(135deg, #B8E4F9, #A8D5F2)",
        color:"#173345",
        padding:"10px"

    };
bodyStyle={
    background:"#a2d2ed",
    color: "#1b2f3c"
};

}
else{
    emoji="🌙"
    greet="Good evening..✨"
    message="Every sunset brings a promise of a new beginning.🌇"

    style={
        background:"linear-gradient(135deg,#334B7D, #172554)",
        color:"white",
        padding:"10px"

    };
    bodyStyle={
        background:"linear-gradient(135deg, #364062, #0c0e1a)",
        color:"white"
    };
}   

ReactDom.createRoot(document.getElementById("root")).render(
    
    <div className="main" style={bodyStyle}>
        <header>
            <h3>My Day..🤗</h3>
            <p>Your Daily Companion🌃</p>
        </header>

        <div className="card" style={style}>
           <h4>A Message Just For You..😇</h4>
            <h1>{emoji}</h1>
            <h2>{greet}</h2>
            <p>{message}</p>

        <div className="details">
            <div>
                <h4>DATE📅</h4>
                <p>{cd.toLocaleDateString()}</p>
            </div>    
            <div>
                <h4>Time⌚</h4>
               <p>{cd.toLocaleTimeString()}</p>
            </div>
    </div>
    <button>Make Your Day Amazing🤩</button>
</div>
</div>
);
