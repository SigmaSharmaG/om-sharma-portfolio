import { ForwardIcon, MoveRight, ImagesIcon } from 'lucide-react'
import {
  BriefcaseBusiness,
  Images,
  Clock3,
  CalendarCheck2,
  ImageIcon,
  TrendingUp,
  CircleDollarSign
} from "lucide-react";

import React from 'react'
import { Link } from 'react-router-dom';
const Dashboard = () => {
  let cards = [1, 2, 3, 4, 5, 6, 7, 8];
  let enq = [1, 2, 3, 4];
  let timeline = [1, 2, 3, 4]
  const dashboardStats = [
    {
      id: 1,
      title: "Total Portfolio",
      value: 128,
      icon: BriefcaseBusiness,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      change: "+12%",
      trend: "up",
    },
    {
      id: 2,
      title: "Hero Slides",
      value: 8,
      icon: Images,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
      change: "+2",
      trend: "up",
    },
    {
      id: 3,
      title: "Pending Enquiries",
      value: 23,
      icon: Clock3,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      change: "+5",
      trend: "up",
    },
    {
      id: 4,
      title: "Confirmed Bookings",
      value: 47,
      icon: CalendarCheck2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      change: "+8%",
      trend: "up",
    },
    {
      id: 5,
      title: "Media Library",
      value: "2.8K",
      icon: ImageIcon,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      change: "+156",
      trend: "up",
    },
    {
      id: 6,
      title: "Monthly Visitors",
      value: "18.4K",
      icon: TrendingUp,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      change: "+24%",
      trend: "up",
    },
  ];
  return (
    <div className='w-full flex-1 p-8 space-y-10'>
      <div className='space-y-2 max-w-7xl mx-auto'>
        <h2 className='font-display text-bold text-5xl text-secondary'>Overview</h2>
        <p className='font-body text-sm text-secondary-container font-medium'>Om Sharma Studio operational health and portfolio performance.</p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto'>
        {
          dashboardStats.map((stats) => {
            const Icon = stats.icon;
            return <div className=' bg-surface-dim rounded-2xl border border-primary-container/20 hover:border-primary-container transition-all p-5 space-y-4'>
              <span className="bg-primary-container/20 p-2 rounded-lg inline-flex">
                <Icon className="text-primary-container w-6 h-6" />
              </span>
              <p className='text-xs font-body text-primary-fixed/50 uppercase font-bold'>{stats.title}</p>
              <p className='text-3xl font-display text-secondary'>{stats.value}</p>
            </div>
          })
        }

        <div className='md:col-span-2 bg-surface-dim rounded-2xl border border-primary-container/20 hover:border-primary-container transition-all p-5 space-y-4'>
          <span className="bg-primary-container/20 p-2 rounded-lg inline-flex">
            <CircleDollarSign className="text-primary-container w-6 h-6" />
          </span>
          <p className='text-xs font-body text-primary-fixed/50 uppercase font-bold'>{"Monthly Revenue"}</p>
          <p className='text-3xl font-display text-secondary'><span className='font-body text-2xl'>₹</span>{" 100,200"}</p>
        </div>




      </div>

      <div className='grid lg:grid-cols-[4fr_2fr] gap-4 max-w-7xl mx-auto'>
        <div className='p-5 md:px-7 bg-surface-dim rounded-2xl border border-primary-container/20 min-h-120'>
          {/* Recent enquiries */}
          <div className='flex items-center justify-between mb-7 '>
            <h2 className='font-display text-3xl text-secondary pl-5 border-l border-primary-container'>Recent Enquiries</h2>
            <Link to='/admin/enquiries' className='uppercase text-primary-container text-sm font-body font-semibold'>View All</Link>
          </div>
          {
            enq.map((e) => {
              return <div className='flex flex-col md:flex-row md:items-center gap-5 p-4 hover:bg-surface-container rounded-md'>
                <div className='flex gap-4 flex-1'>
                  <div className='h-10 w-10 rounded-full bg-on-primary'>
                    {/* Avatar */}
                  </div>
                  <div className='flex-1'>
                    <p className='text-secondary font-body font-bold '>Ritik Awasthi</p>
                    <p className='text-tertiary-container font-body font-medium text-sm'>Wedding photoshoot • Oct 2, 2026</p>
                  </div>
                </div>

                <div className='flex justify-between gap-10'>
                  <p className='text-primary-container font-body text-xs font-bold uppercase px-2 py-1 rounded-sm bg-primary-fixed-dim/10'>New Lead</p>

                  <button className='text-secondary-fixed'><MoveRight size={17} /></button>
                </div>

              </div>
            })
          }
        </div>

        <div className='p-5 px-7 bg-surface-dim rounded-2xl border border-primary-container/20 min-h-120 space-y-10'>
          <h2 className='font-display text-3xl text-secondary'>Timeline</h2>

          <div>
            {
              timeline.map((t) => {
                return <div className='border-l border-primary-container/20 px-7 pb-5 relative'>
                  <div className='h-2 w-2 bg-primary rounded-full absolute top-1 -left-1'></div>

                  <p className='font-body text-xs text-primary-container font-bold uppercase'>Today • 14:00</p>
                  <p className='font-body text-md text-secondary font-bold'>Rajesh Photoshoot</p>
                  <p className='text-xs text-tertiary-container'>Arjun Nagar</p>
                </div>
              })
            }
          </div>

          <button className='w-full text-center py-2 uppercase font-body text-secondary border border-tertiary-container/20 rounded-md hover:border-primary-container transition-all'>Full calendar</button>


        </div>
      </div>
    </div>
  )
}

export default Dashboard