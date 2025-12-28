import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

function Home() {

  return (
    <div>
      <div className='my-4'>
        <h5 className='text-center'>Welcome to the home page</h5>
      </div>
    </div>
  )
}

export default Home