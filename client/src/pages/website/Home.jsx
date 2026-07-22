import React from 'react'
import hero1 from "../../assets/hero-1.jpg";
import hero2 from "../../assets/hero-2.jpg";
import hero3 from "../../assets/hero-3.jpg";
import hero4 from "../../assets/hero-4.jpeg";
import hero5 from "../../assets/hero-5.jpeg";
import hero6 from "../../assets/hero-6.JPG";
import { Menu, X, MoveRightIcon, MoveLeft } from "lucide-react";
import Footer from '../../components/Footer';
import img from "../../assets/img1p.jpg";
import img2 from "../../assets/img2p.jpg";
import {Link} from "react-router-dom"

const Home = () => {
  return (
    <div>
      {/* Hero section */}
      <section className='h-screen relative overflow-hidden'>
        <img src={hero6} alt="" className='w-full h-full object-cover absolute inset-0' />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className='absolute inset-0 text-white flex flex-col gap-8 justify-center items-center z-20 pt-20'>
          <p className='uppercase text-[#C5932A] tracking-widest text-sm sm:text-md font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'>Wedding Photography</p>
          {/* <h2 className='text-4xl sm:text-6xl font-montserrat text-center px-5'>Om Sharma Photography</h2> */}
          <h2 className="relative z-10 text-4xl sm:text-7xl font-montserrat text-center px-5 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
  Om Sharma Photography
</h2>
          <p className='text-md md:text-xl font-light text-gray-200 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'>Capturing the extraordinary in every moment</p>
          <div className='flex flex-col sm:flex-row gap-6'>
            <Link className='px-10 py-3 bg-[#C5932A] uppercase text-md text-black' to='/portfolio'>View Portfolio</Link>
            <Link className='px-10 py-3 bg-transparent border border-gray-400 uppercase text-md' to='/contact'>Book session</Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-42 bg-linear-to-b from-transparent to-[#050505]" />

      </section>


      {/* Featured work */}
      <section className=' bg-[#050505] py-20 flex flex-col gap-5'>
        {/* <div className="absolute bottom-0 left-0 w-full h-42 bg-linear-to-b from-transparent to-[#050505]" /> */}
        <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Portfolio</p>
        <h2 className='text-white text-4xl font-montserrat text-center'>Featured Work</h2>
        {/* Album grid */}
        <div className='max-w-7xl mx-auto px-5 space-y-5 flex flex-col justify-center items-center mt-5'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
            <img src={img} alt="" />
            <img src={img2} alt="" />
          </div>

          <div className='grid grid-cols-1'>
            <img src={hero4} alt="" />
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-5'>
            <img src={hero1} alt="" />
            <img src={hero3} alt="" />
            <img src={hero3} alt="" />
          </div>

          <Link to='/portfolio' className='uppercase text-sm font-semibold text-[#C5932A]  font-montserrat'> View All Work</Link>
          {/* <MoveRightIcon/> */}
        </div>
      </section>

      {/* Testimonials */}
      <section className='bg-[#121212] py-20 flex flex-col gap-5 justify-center items-center'>
        <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Testimonials</p>
        <h2 className='text-white text-4xl font-montserrat text-center'>Kind Words</h2>
        <p className='text-center text-md sm:text-xl text-white max-w-5xl mx-auto px-5 mt-10'>"Om Sharma captured our wedding with such artistry. Every photo tells a story we'll cherish forever. His eye for detail is truly remarkable."</p>
        <div className='flex flex-col justify-center items-center gap-1'>
          <p className='text-white text-md font-bold'>Garvit Sharma</p>
          <p className='text-white text-sm font-thin'>Wedding Clients</p>
        </div>
        <div className='flex gap-4 mt-10'>
          <button className='text-gray-500 px-2 py-2 border-[0.1px] border-gray-500'><MoveLeft /></button>
          <button className='text-gray-500 px-2 py-2 border-[0.1px] border-gray-500'><MoveRightIcon /></button>
        </div>
      </section>

      <section className='bg-[#050505] py-20 flex flex-col gap-5 justify-center items-center'>
        <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Let's create together</p>
        <h2 className='text-white text-4xl font-montserrat text-center'>Ready to Tell Your Story?</h2>
        <p className='text-center text-xs sm:text-lg text-white max-w-3xl mx-auto px-5 mt-10 font-thin font-montserrat'>Every great photograph begins with a conversation. Let's discuss how we can create something beautiful together.</p>
        <Link to='/contact' className='py-3 px-10 uppercase bg-[#C5932A] w-max font-semibold text-sm'>Book a session</Link>
      </section>



    </div>
  )
}

export default Home