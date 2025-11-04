import { useParams} from "react-router-dom"
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UpdateUsers=()=>{
    // let params=useParams();
    // let paramsId=params.id;
    // console.log(paramsId);
    let {id}=useParams();
    // console.log(id);
let [values,setValues]=useState({username:"",email:"",name:""});
let change=(e)=>{
  setValues({...values,[e.target.name]:e.target.value})
}
useEffect(()=>{
    axios.get(`http://localhost:4040/users/${id}`)
    .then(res=>setValues(res.data))
},[]
)
let x=useNavigate();
let UpdateUser=(e)=>{
    e.prventdefault()
     axios.put("http://localhost:4000/users/${id}",values)
    .then(()=>x("/"))
}
return(
    <>
    <h1>Welcome to update Page</h1>
      <form> 
           <input type="text" placeholder="enter name" name="name" value={values.name} onChange={change} ></input>
           <input type="text" placeholder="enter userame" name="username" value={values.username} onChange={change}></input>
           <input type="text" placeholder="enter email" name="email" value={values.email} onChange={change}></input>     
        <button onClick={UpdateUser}>Submit</button>
    </form>
    </>
)
}
export default UpdateUsers