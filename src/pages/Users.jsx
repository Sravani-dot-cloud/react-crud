import React,{useEffect} from "react"
const Users=()=>
{
    useEffect(()=>{
        axios.get("https:/api.github.com/users").then(res=>console.log(res.data));
    },[])
    return(
        <>
        <h1>getUsers</h1>
        </>
    )
}
export default Users
////npx json-server --watch db.json --port 2000