import { useState } from "react"
const Toggle=()=>{
    const [mode,setMode]=useState("dark")
    return(
    <>
    <h1>mode:{mode}</h1>
     <button onClick={()=>{setMode(prevMode => (prevMode === "dark" ? "light" : "dark"))}}>Click</button>
    </>
    )
}
export default Toggle

