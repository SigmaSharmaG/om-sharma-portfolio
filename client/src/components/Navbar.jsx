import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu , X} from "lucide-react";
import logo from "../assets/black logo.JPEG"

const Navbar = () => {
    const [isOpen,setIsOpen] = useState(false);
    const links = [
        { label: "Home", path: "/" },
        { label: "Portfolio", path: "/portfolio" },
        { label: "Services", path: "/services" },
        { label: "About", path: "/about" },
        { label: "Contact", path: "/contact" },
    ]

    return (
        <nav className='lg:px-6 fixed top-0 left-0 z-50 w-full bg-black/20 backdrop-blur-xl
        '>
            <div className='flex justify-between items-center h-14 px-6 sm:px-12 py-8'>
                <div>
                    {/* logo */}
                    <span className='text-xl md:text-2xl h-full text-white font-montserrat'>Om Sharma <sup className='text-[12px]'>TM</sup></span>
                    {/* <img src={logo} alt="logo" className="w-60 h-auto object-contain py-5" /> */}
                </div>

                <div className='lg:flex gap-8 justify-around items-center h-full hidden '>
                    {/* Menubar (Desktop) */}
                    {
                        links.map((link) => {
                            return (
                                <li key={link.path} className='list-none uppercase text-sm text-white tracking-widest font-light font-montserrat hover:text-orange-300 transition'>
                                    <Link to={link.path}>
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        })
                    }
                </div>

                <button className='text-white lg:hidden' onClick={()=>{setIsOpen(!isOpen)}}>{
                    isOpen ? <X/> : <Menu/>
                    }</button>
            </div>

            {
                isOpen && (
                    <div className='flex flex-col items-center justify-center gap-5 bg-transparent backdrop-blur py-10'>
                        {
                        links.map((link) => {
                            return (
                                <li key={link.path} className='list-none uppercase text-sm text-white tracking-widest font-light font-montserrat hover:text-orange-300 transition'>
                                    <Link to={link.path}>
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        })
                    }
                    </div>
                )
            }

        </nav>
    )
}

export default Navbar