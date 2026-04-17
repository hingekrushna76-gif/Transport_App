import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './Nav'
import CarHome from './CarHome'
import CarAbout from './CarAbout'
import CarGallery from './CarGallery'
import CarServices from './CarServices'
import CarContact from './CarContact'
import CarNavButton from './CarNavButton'

const CarRouting = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<CarHome/>}/>
        <Route path='/about' element={<CarAbout/>}/>
        <Route path='/gallery' element={<CarGallery/>}/>
        <Route path='services' element={<CarServices/>}/>
        <Route path='/contact' element={<CarContact/>}/>
        <Route path='/booking' element={<CarNavButton/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default CarRouting
