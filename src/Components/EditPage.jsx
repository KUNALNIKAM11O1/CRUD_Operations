import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const EditPage = () => {

  const nav = useNavigate()



  const [data,setdata] = useState({name:"",role:"",goals:""})

   {/* 3 */}
   const {id} = useParams()


    {/* 4 */}

    const Fetchdata=async()=>{
     
      try{
      const result = await axios.get(`http://localhost:3000/footballers/${id}`)
      console.log(result.data)

      setdata({name:result.data.name,role:result.data.role,goals:result.data.goals})
      console.log("Data fetched successfully")

     
     

      } catch(err) {
        console.log("internal server side error")
      }
    }

    useEffect(()=>{

      Fetchdata()

    },[])


    const dataUpdate=(e)=>{
      

      setdata({...data,[e.target.name]:e.target.value})
      console.log(data)
    }

    const UpdateForm=async(e)=>{
      e.preventDefault()
     
      try{

        await axios.patch(`http://localhost:3000/footballers/${id}`,data)

         nav('/userdata')

      } catch(err){
        console.lo(err)
      }

    }

  return (
    <>

    <div className="form-container" style={{height:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>

    <h2 style={{backgroundColor:"bisque"}}>User Info Edit Page</h2>

    <form onSubmit={(e)=>UpdateForm(e)} style={{marginTop:'20px',backgroundColor:"tomato",padding:"20px"}}>

      <label htmlFor="">Update Player Name :</label>
      <input type="text" name='name' id='name' placeholder='update name' value={data.name} onChange={(e)=>dataUpdate(e)} />

      <br />
      <br />

      <label htmlFor="">Update Player Role :</label>
      <input type="text" name='role' id='role' placeholder='update role' value={data.role} onChange={(e)=>dataUpdate(e)} />

      <br />
      <br />

      <label htmlFor="">Update Number of Goals :</label>
      <input type="text" name='goals' id='goals' placeholder='update number of goals' value={data.goals} onChange={(e)=>dataUpdate(e)} />

      <br />
      <br />
      
      <center>
      <button type='update' className='btn btn-success ms-2'>Update Form</button>
      
      </center>
    </form>
    
    </div>
    
    </>
  )
}

export default EditPage