import React,{useState,useEffect} from "react";
const Counter=()=>{
const [count,setCount]=useState(0);
return(
    <>
    <h1>count :{count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <button onClick={()=>setCount(count-1)}>Decrement</button>
    <button onClick={()=>setCount(0)}>reset</button>
    </>
)
}
export default  Counter