import React,{useEffect,useState} from "react"
import axios from 'axios'
import { Link } from "react-router-dom"
const GetUsers=()=>
{
    let [users,setUsers]=useState([])
    useEffect(()=>{
        axios.get("http://localhost:4040/users")
        .then(res=>setUsers(res.data));
    })
    function  deletes(id)
    {
        console.log(id);
        axios.delete(`http://localhost:4040/users/${id}`)
        .then(res=>setUsers(console.log(res.data))
    )       
    }
    return(
      <div>
        <h1>Welcome to CRUD Operations </h1>
        <Link to="/add"><button>add+</button></Link>
        <table border={1}>
            <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>UserName</th>
                <th>Operations</th>
            </tr>
            </thead>
            <tbody>
                {
                    users.map((res,ind)=>{
                       return <tr key={res.id}>
                            <td>{ind+1}</td>
                            <td>{res.name}</td>
                            <td>{res.email}</td>
                            <td>{res.username}</td>
                            <td>
                                <button onClick={()=>deletes(`${res.id}`)}>delete</button>
                               <Link to={`/edit/${res.id}`}><button>edit</button></Link>
                            </td>
                        </tr>
                      }
                 )
                    
                }
            </tbody>
        </table>
      </div>
    )
}
export default GetUsers