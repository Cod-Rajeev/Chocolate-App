import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './Home'
import BrandedChocolate from '../Branded Chocolate/BrandedChocolate'
import Chocolate from '../Chocolate/Chocolate'

const Navbar = () => {
  return (
    <>
  
  <nav className='flex items-center p-6 bg-amber-950 max-w-full min-w-28  flex-wrap justify-between  px-4 mx-auto'>
        <li className='  text-amber-600 hover:text-yellow-200 font-bold inline-block text-5xl'>
        <NavLink to="/home">Choco</NavLink>
        </li>
    <div className='flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto'>
        <li className='ml-20 text-white hover:text-yellow-200  inline-block'>
        <NavLink to="/home">Home</NavLink>
        </li>
        <li className='ml-20 text-white hover:text-yellow-200 inline-block'>
        <NavLink to="/brandedchocolate">Brandend Chocolate</NavLink>
        </li>
        <li className='ml-20 text-white hover:text-yellow-200 inline-block'>
        <NavLink to="/chocolate">Chocolate</NavLink>
        </li>
        <li className='ml-20 text-white hover:text-yellow-200 inline-block'>
        <NavLink to="/giftbox">Gift Box</NavLink>
        </li>   
        <li className='ml-20 text-white hover:text-yellow-200 inline-block'>
        <NavLink to="/newcollection">New Collection</NavLink>
        </li>
        <li className='ml-20 text-white hover:text inline-block w-10 '>
        <NavLink to="/page">Page</NavLink>
        </li>
        </div>
    </nav>



   



    <Routes>
      <Route path="/home" element={<Home/>} />
      <Route path="/brandedchocolate" element={<BrandedChocolate/>} />
      <Route path='/chocolate' element={<Chocolate/>} />
      {/* <Route path='/gift'/> */}
    </Routes>


    </>
  )
}

export default Navbar