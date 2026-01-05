import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import { toast } from 'react-toastify'
import { NavLink } from 'react-router-dom'



const UserData = () => {

  const[data,setdata] = useState([])

  const fetchAPI=async()=>{

    try{

      

      const result =await axios.get("http://localhost:3000/footballers")
    //  console.log(result)
    console.log(result.data)

      setdata(result.data)
      console.log("Data fetched successfully")

    } catch(err) {
        console("failed to fetct" + err)
    }

  }

  useEffect(()=>{

    fetchAPI()

  },[])

  const deleteInfo=async(id)=>{
    try{

      

      const result=data.filter((val)=>val.id!==id)
      setdata(result)


      await axios.delete(`http://localhost:3000/footballers/${id}`)

    } catch(err){
      console.log(err)
      console.log("Data fetching failed..")
    }
  }

  console.log(data)
  return (
   <>
   <table className='table table-bordered table-striped table-hover mt-5'>
      <thead className='text-light'>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Role</th>
          <th>Goals</th>
          <th>Action</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

       {
        data.map((val,index)=>{
          return(
            <tr key={val.id}>
              <>
              <td>{val.id}</td>
              <td>{val.name}</td>
              <td>{val.role}</td>
              <td>{val.goals}</td>
              <td><i className='fa fa-trash fw-bold text-danger' onClick={()=>window.confirm(`Are you sure ?`) ?  deleteInfo(val.id) : null}></i></td>

              {/* 1 */}
              <td><NavLink to={`/edit/${val.id}`}><i className='fa fa-edit fw-bold text-success'></i></NavLink></td>
              
              </>
            </tr>
          )
        })
       }
       
      </tbody>
    </table>
  


   </>
  )
}

export default UserData