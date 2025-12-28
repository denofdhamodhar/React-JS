import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

function Contact() {
  const activeClass = "underline underline-offset-8";
  return (
    <div>
        <div className='flex gap-x-6 px-2'>
             <NavLink className={({isActive}) => (isActive ? activeClass : "")} to="/contact/map">Map</NavLink>
             <NavLink className={({isActive}) => (isActive ? activeClass : "")} to="/contact/details">Details</NavLink>
        </div>
        <div className='p-2'>
          <Outlet />
        </div>
    </div>
  )
}

export default Contact 