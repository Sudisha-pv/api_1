import React, { useEffect , useState} from 'react'
import { useParams } from 'react-router-dom'
import { MDBListGroup, MDBListGroupItem } from 'mdb-react-ui-kit';

function ViewUser() {
   const {id}=useParams()
   console.log(id);



   const[user,setuser]=useState({})


   //define url
   const baseUrl='https://jsonplaceholder.typicode.com/users'

   //2 define function for API call
 const viewUser= async()=>{
   const response= await fetch(`${baseUrl}/${id}`)
   .then(res=>res.json())
   .then(data=>setuser(data));

   }
   console.log(user);
   

useEffect(()=>{
 viewUser()
},[])




 return (
    <div>
      <h1 >ViewUser</h1>
      <div className="container border p-5 m-5 shadow">
      <MDBListGroup style={{ minWidth: '22rem' }} light>
      <MDBListGroupItem
        tag='button'
        action
        noBorders
        active
        aria-current='true'
        type='button'
        className='px-3'
      >
        Username:{user.name}
      </MDBListGroupItem>
      <MDBListGroupItem tag='button' action noBorders type='button' className='px-3'>
       Email:{user.email}
      </MDBListGroupItem>
      <MDBListGroupItem tag='button' action noBorders type='button' className='px-3'>
      phone:{user.phone}
      </MDBListGroupItem>
      <MDBListGroupItem tag='button' action noBorders type='button' className='px-3'>
       website:{user.website}
      </MDBListGroupItem>
      <MDBListGroupItem tag='button' action noBorders disabled type='button' className='px-3'>
     
      </MDBListGroupItem>
    </MDBListGroup>
      </div>
    </div>
  )
}

export default ViewUser