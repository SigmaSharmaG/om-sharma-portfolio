import React from 'react'
import Footer from '../../components/Footer'
const Portfolio = () => {
  const images = [1,2,3,4,5,6,7,8,9]
  return (
    <div className='min-h-screen bg-[#050505] pt-30 space-y-20'>
      <div className='space-y-5'>
        <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Gallery</p>
        <h2 className='text-white text-4xl font-montserrat text-center'>Portfolio</h2>
      </div>
      <div className='text-white flex flex-wrap gap-7 justify-center max-w-3xl mx-auto'>
        <button className='px-5 py-2 border uppercase'>All</button>
        <button className='px-5 py-2 border uppercase'>Wedding</button>
        <button className='px-5 py-2 border uppercase'>Portraits</button>
        <button className='px-5 py-2 border uppercase'>Events</button>
        <button className='px-5 py-2 border uppercase'>Fashion</button>
        <button className='px-5 py-2 border uppercase'>Nature</button>
      </div>

      {/* Collection */}
      <div className='min-h-screen grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 px-10 max-w-7xl mx-auto pb-10'>
        {
          images.map(() => {
            return (<div className='bg-gray-800 min-h-116 '></div>)
          })
        }
      </div>
      
    </div>
  )
}

export default Portfolio