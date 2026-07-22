import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Routes,Route } from 'react-router-dom'
import Portfolio from './pages/Portfolio'
import Service from './pages/Service'
import About from './pages/About'
import Contact from './pages/Contact'
function App() {
  
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/services' element={<Service/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
      
    </>
  )
}

export default App
