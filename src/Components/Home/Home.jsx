import React, { useEffect, useState } from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBBtn
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
function Home() {
   
//4 state creation for holding array of data
const[userData,setUserData]=useState([])



//1 define url
  const baseUrl='https://jsonplaceholder.typicode.com/users'

 //2 define function for API call
 const ApiCall= async ()=>{
   const response = await fetch(baseUrl)
   .then(res=>res.json())
   .then(data=>setUserData(data))

   
 }
 console.log(userData);
 

 //create useEffect
 useEffect(()=>{
   ApiCall()
 },[])





  return (
    <div>
        <div className='row'>
            {
              userData.map(item=>(
                   <div className='col'>
                      <MDBCard>
                          <MDBCardBody>
                            <MDBCardTitle>Name:{item.name}</MDBCardTitle>
                            <MDBCardText>Email: {item.email}</MDBCardText>
                            <MDBCardText> City:{item.address.city}</MDBCardText>
                            

                            <MDBCardText>
                           Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti dolor repellendus consequuntur quos facere optio consequatur .
                            </MDBCardText>
                            <Link to={`ViewUser/${item.id}`}>
                            <MDBBtn>Details</MDBBtn>
                            </Link>
                          </MDBCardBody>
                        </MDBCard>
                   </div>
              ))
            }
        </div>
    </div>
  )
}

export default Home