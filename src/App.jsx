import React from "react";
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
// import Users from "./pages/Users"
import Error from "./pages/Error"
// import HelloExample from "./REVISION/HelloExample";
// import Greeting from "./REVISION/Greeting";
// import Counter from "./REVISION/Counter";
// import Toggle from "./REVISION/Toggle";
import GetUsers from "./pages/GetUsers";
import AddUsers from "./pages/AddUsers";
import UpdateUsers from "./pages/UpdateUsers";
import Pixabay from "./Pixabay";
import Pagination from "./Pagination";
import ApiPaging from "./ApiPaging";
import Wheather from "./Wheather";
import Portfolio from "./Portfolio";
 const App=()=>{
  return(
    <div>
      {/* <BrowserRouter>
      <Routes>
      <Route path="/" element={<GetUsers/>}></Route>
      <Route path="/add" element={<AddUsers/>}></Route>
      <Route path="/edit/:id" element={<UpdateUsers/>}></Route>
      <Route path="*" element={<Navigate to ="/pagenotfound"/>}></Route>
      <Route path="/pagenotfound" element={<Error/>}></Route>
      </Routes>
      </BrowserRouter>  */}
      {/* <Pixabay/> */}
      {/* <Pagination/> */}
      {/* <ApiPaging/> */}
      {/* <Wheather/> */}
      <Portfolio/>
    </div>
  )
 }
 export default App
  