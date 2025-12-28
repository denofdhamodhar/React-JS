import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
        <div className='container '>
        <Navbar />
        <Outlet />
    </div>
    </div>
  )
}

export default Layout