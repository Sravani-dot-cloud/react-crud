import React,{ useState } from "react"
import axios from "axios"
import {useNavigate } from "react-router-dom"
const AddUsers=()=>{
    let [values,setValues]=useState({username:""})
    let change=(e)=>
    {
        setValues({...values,[e.target.name]:e.target.value})
    }
    let x=useNavigate();
    console.log(values);
    let sendUser=(e)=>
    {
        e.preventDefault();
        axios.post("http://localhost:4000/users",values)
        .then(()=>x("/"))
    }
    return(
    <>
    <h1>Welcome to add Page</h1>
    <form>
           <input type="text" placeholder="enter name" name="name" onChange={change}></input>
           <input type="text" placeholder="enter userame" name="username" onChange={change}></input>
           <input type="text" placeholder="enter email" name="email" onChange={change}></input>     
        <button onClick={sendUser}>Submit</button>
    </form>

    </>
    )
}
export default AddUsers 

