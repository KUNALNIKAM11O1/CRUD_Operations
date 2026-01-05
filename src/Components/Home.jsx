import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import {toast } from 'react-toastify';

const Home = () => {

  const nav = useNavigate()

  const [data,setdata] = useState({name:"",role:"",goals:""})

   const dataHandler=(e)=>{
    setdata({...data,[e.target.name]:e.target.value})
   }

   const SubmitMe=async(e)=>{

    try{
       e.preventDefault()
     console.log(data)

     toast.success("User Registation Done")

     await axios.post("http://localhost:3000/footballers",data)

      setdata({name:"",role:"",goals:""})

      console.log("User registration successful")

    }
    catch(err){
      console.log("Unable to  register userdata" + err)

      
    }

    nav('/userdata')
   
   }

  
  
  return (
    <>

    <div className="form-container" style={{height:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
      
     <h2 style={{marginTop:"20px",backgroundColor:"steelblue"}}>Player Info Form</h2>

   
    <form onSubmit={(e)=>SubmitMe(e)} style={{marginTop:'20px',backgroundColor:"skyblue",padding:"20px"}}>

      <label htmlFor="">Enter Player Name :</label>
      <input type="text" name='name' id='name' placeholder='Eg.Zidane' value={data.name} onChange={(e)=>dataHandler(e)} />

      <br />
      <br />

      <label htmlFor="">Enter Player Role :</label>
      <input type="text" name='role' id='role' placeholder='Eg.Defender' value={data.role} onChange={(e)=>dataHandler(e)} />

      <br />
      <br />

      <label htmlFor="">Enter Number of Goals :</label>
      <input type="text" name='goals' id='goals' placeholder='Enter no of goals scored' value={data.goals} onChange={(e)=>dataHandler(e)} />

      <br />
      <br />

      <center>

      <button type='submit' className='btn btn-success ms-2'>Submit</button>
      </center>
    </form>

   </div>
    
    
    
    
    </>
  )
}

export default Home