
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import ViewUser from './Components/ViewUser/ViewUser'


function App() {
  

  return (
    <>
    <Header/>
      
<Routes>
   <Route  path='/'element={<Home/>}/>

   <Route  path='/ViewUser/:id'  element={<ViewUser/>}/>
</Routes>



    <Footer/>

     
    </>
  )
}

export default App
