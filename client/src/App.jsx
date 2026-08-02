import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/website/Home'
import { Routes, Route } from 'react-router-dom'
import Portfolio from './pages/website/Portfolio'
import Service from './pages/website/Service'
import About from './pages/website/About'
import Contact from './pages/website/Contact'
import WebsiteLayout from './layouts/WebsiteLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/admin/Dashboard'
import Login from './pages/admin/Login'
import Hero from './pages/admin/Hero'
import Enquiries from './pages/admin/Enquiries'
import PortfolioAdmin from './pages/admin/PortfolioAdmin'
function App() {

  return (
    <>

      <Routes>
        {/* Public */}
        <Route path='/' element={<WebsiteLayout />}>
          <Route index element={<Home />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/services' element={<Service />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Route>

        {/* Admin */}
        <Route path='/admin/login' element={<Login/>}/>
        <Route element={<ProtectedRoute />}>
          <Route path='/admin' element={<DashboardLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path='hero' element={<Hero/>}/>
            <Route path='portfolio' element={<PortfolioAdmin/>}/>
            <Route path='enquiries' element={<Enquiries/>}/>
            

          </Route>
        </Route>

      </Routes>



    </>
  )
}

export default App
