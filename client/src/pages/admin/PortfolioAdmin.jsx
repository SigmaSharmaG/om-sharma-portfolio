import React from 'react'
import { MdOutlineAddAPhoto } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { AiOutlineClear } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";


const PortfolioAdmin = () => {
    return (
        <div className='w-full flex-1 p-8 space-y-10'>
            <div className='space-y-7 max-w-7xl mx-auto'>
                <div className='space-y-2'>
                    <p className='text-xs font-thin font-body uppercase text-secondary/40 tracking-wider'>Om Sharma photography {" > "}<span className='text-primary-container/70'>Portfolio</span></p>
                    <h2 className='font-display text-bold text-5xl text-secondary'>Portfolio Management</h2>
                    <div className='flex items-center justify-between'>
                        <p className='font-body text-sm text-secondary font-medium w-xl'>Manage your curated visual narratives. Organize by category, track publication status, and feature your finest work.</p>
                        {/* <button className='font-body text-sm font-medium text-secondary border border-surface-container py-2 px-4 rounded-md flex items-center gap-2'><IoFilterSharp />
              Filter</button> */}
                    </div>
                </div>

                <div className='flex items-center justify-between border-t border-b border-surface-container py-5 px-2'>
                    <div className='flex items-center gap-5'>
                        <div className='space-y-2'>
                            <p className='text-primary-fixed/40 uppercase text-xs font-body tracking-wide'>Category</p>
                            <select name="" id="" className='bg-surface-container text-secondary p-1 rounded-md w-40'>
                                <option value="" >All Categories</option>
                            </select>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-primary-fixed/40 uppercase text-xs font-body tracking-wide'>Status</p>
                            <select name="" id="" className='bg-surface-container text-secondary p-1  rounded-md w-40'>
                                <option value="" >All Status</option>
                            </select>
                        </div>
                        <button className='mt-auto bg-surface-dim py-1 px-3 rounded-md text-primary-fixed/40 text-md flex items-center gap-2'><AiOutlineClear size={20}/>
 Clear</button>
                    </div>

                    <div className='flex items-center gap-4'>
                        <p className='text-md font-body text-secondary'>Selected : <span className='text-primary-container font-bold'>0 items</span></p>
                        {/* Delete button */}
                        <button className='p-2 text-secondary/30 hover:border border border-transparent hover:border-secondary/20 rounded-sm transition-all ease-in-out '><RiDeleteBin6Line size={25}/></button>
                    </div>
                </div>

                <div className='grid grid-cols-4 gap-4'>
                    <div>
                        {/* Image */}
                        <div className='bg-surface-dim h-88 rounded-2xl'>
                        </div>

                        <div className='py-4 px-2'>
                            <div className='flex items-center justify-between'>
                                <div className=''>
                                    <p className='text-xs tracking-wider text-primary-container text-body font-bold uppercase '>Wedding</p>
                                    <p className='text-md text-secondary font-display'>Saksham photoshoot</p>
                                </div>
                                <p className='mb-auto px-3 text-xs bg-green-600/30 text-green-500 py-1 rounded-sm'>Published</p>
                            </div>
                            <div className='flex py-2 justify-between items-center'>
                                <p className='text-sm text-secondary/40 flex items-center gap-1'>
                                <IoLocationOutline />
                                Arjun Nagar</p>
                                <p className='text-sm text-secondary/40 flex items-center gap-2'>
                                <SlCalender />

                                 Oct 2024</p>

                            </div>
                        </div>

                    </div>

                    <div className='bg-surface-dim h-88 rounded-2xl border-dashed border-secondary/30 border-2 flex flex-col items-center justify-center gap-2 hover:bg-on-primary-container/30 hover:border-primary-container transition-all ease-in-out'>
                        <span className='rounded-full p-5 bg-surface-bright flex items-center justify-center'>
                        <MdOutlineAddAPhoto size={35} className='text-primary-container'/>
                        </span>
                        <p className='text-xl font-body text-secondary'>Add New </p>
                        <p className='uppercase font-body text-xs text-primary-fixed-dim/50 font-bold'>Create your portfolio</p>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default PortfolioAdmin