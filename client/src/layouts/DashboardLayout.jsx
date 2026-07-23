import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/dashboard/Sidebar'
import Header from '../components/dashboard/Header'


const DashboardLayout = () => {
  return (
    <div className='min-h-screen flex bg-surface-lowest'>
        {/* Sidebar */}
        <Sidebar/>
        
        <main className='flex-1 min-w-0 flex flex-col'>
          {/* Topbar */}
            <Header/>
            <Outlet/>
        </main>
    </div>
  )
}

export default DashboardLayout