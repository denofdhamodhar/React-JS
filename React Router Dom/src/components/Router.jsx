import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Map from './Map'
import Details from './Details'
import Owner from './Owner'
import Gallery from './Gallery'

function Router() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' Component={Home}>
            <Route path='about' Component={About} />
            <Route path='about/:owner' Component={Owner} />
            <Route path='gallery' Component={Gallery} />
            <Route path='contact' Component={Contact}>
              <Route path='map' Component={Map} />
              <Route path='details' Component={Details} />
            </Route>
          </Route>
          <Route path='/home' Component={Home} />
          <Route path='*' element={<h3>Page Not Found</h3>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Router