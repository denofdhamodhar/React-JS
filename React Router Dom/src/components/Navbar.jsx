import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
    const activeClass = "text-sky-400 underline underline-offset-8";
  return (
    <div>
        <nav className='py-10 w-full flex justify-center items-center gap-x-20 text-xl'>
            <NavLink className={({isActive}) => (isActive ? activeClass : "")}  to="/">Home</NavLink>
            <NavLink className={({isActive}) => (isActive ? activeClass : "")}  to="/about">About</NavLink>
            <NavLink className={({isActive}) => (isActive ? activeClass : "")}  to="/Gallery">Gallery</NavLink>
            <NavLink className={({isActive}) => (isActive ? activeClass : "")}  to="/contact">Contact</NavLink>
        </nav>
    </div>
  )
}

export default Navbar