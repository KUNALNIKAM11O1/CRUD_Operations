import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import UserData from './Components/UserData'
import Navbar from './Components/Navbar'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EditPage from './Components/EditPage'

const App = () => {
  return (
   <>
   <ToastContainer/>
   
   <Router>

    <Navbar/>

     <Routes>

      <Route path='/'  element={<Home/>}       />
       <Route path='/userdata'  element={<UserData/>}       />
        <Route path='*'  element={<Home/>}       />

        {/* 2 */}
        <Route path='/edit/:id' element={<EditPage/>}></Route>


     </Routes>





   </Router>
   
   
   
   
   
   
   
   </>
  )
}

export default App