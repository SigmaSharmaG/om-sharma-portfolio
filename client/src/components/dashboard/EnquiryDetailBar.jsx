import React from 'react'
import { IoClose } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { PiMoneyFill } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdAddIcCall } from "react-icons/md";
const EnquiryDetailBar = ({sidebar,setSidebar}) => {
    return (
        <div className='transition-all fixed h-screen w-110 bg-surface-lowest z-10 top-0 right-0 border-l border-surface-container overflow-y-auto no-scrollbar'>
            <div className='sticky z-30 top-0 left-0 bg-surface-lowest flex item-center justify-between border-b border-secondary/20 p-7'>
                <h2 className='font-display text-bold text-2xl text-secondary'>Enquiry Detail</h2>
                <button className='text-secondary text-md' onClick={()=>setSidebar(!sidebar)}><IoClose size={30} /></button>
            </div>

            <div className='w-full p-8 space-y-8'>
                <div className='flex items-center gap-4'>
                    <div className='h-15 w-15 bg-primary-container/20 rounded-xl border border-primary'>
                        {/* Avatar */}
                    </div>
                    <div>
                        <p className='text-2xl font-display text-secondary'>Robin D'suza</p>
                        <p className='text-sm uppercase font-body tracking-wide text-primary-container font-bold'>Active wedding prospect</p>
                    </div>
                </div>

                <div className='flex gap-15'>
                    <div>
                        <p className='text-xs uppercase font-body tracking-wide text-secondary/60'>Email address</p>
                        <p className='text-sm text-secondary font-semibold'>robin@gmail.com</p>
                    </div>

                    <div>
                        <p className='text-xs uppercase font-body tracking-wide text-secondary/60'>Phone number</p>
                        <p className='text-sm text-secondary font-semibold'>+91 998 765 4321</p>
                    </div>
                </div>

                <div className='space-y-4'>
                    <p className='text-xs font-body font-bold tracking-wider text-primary-container uppercase py-1 border-b border-primary-container/50 w-max'>Original Message</p>
                    <p className='text-sm font-body text-secondary p-4 bg-surface-container rounded-xl'>"I am looking for a full-day wedding coverage for our ceremony at the Villa Monolith. We specifically loved your editorial, high-contrast style shown in the 2023 collection. We are expecting around 200 guests and would need at least two photographers. Could you provide a custom quote for the full suite including an engagement shoot?"</p>
                </div>

                <div className='flex gap-4'>
                    <div className='p-4 bg-surface-container rounded-xl flex-1'>
                        <span className="inline-flex pb-2"><SlCalender className='text-primary-container' /></span>
                        <p className='text-secondary/40 uppercase font-body tracking-wider text-xs'>Event date</p>
                        <p className='text-secondary text-sm font-bold'>Octuber 2, 2026</p>
                    </div>

                    <div className='p-4 bg-surface-container rounded-xl flex-1'>
                        <span className="inline-flex pb-2"><PiMoneyFill className='text-primary-container' /></span>
                        <p className='text-secondary/40 uppercase font-body tracking-wider text-xs'>Stated budget</p>
                        <p className='text-secondary text-sm font-bold'>₹ 50,000</p>
                    </div>
                </div>

                <div className='space-y-2'>
                    <div>
                        <p className='text-secondary/40 uppercase font-body tracking-wider text-xs'>Connect with client</p>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='flex-1 px-2 py-2 rounded-md bg-green-400/10 text-green-600 border border-green-400/30 text-sm font-body font-medium hover:bg-green-400/20 transition-all flex items-center justify-center gap-2'><FaWhatsapp size={18} /> WhatsApp</button>
                        <button className='flex-1 px-2 py-2 rounded-md bg-yellow-400/10 text-yellow-600 border border-yellow-400/30 text-sm font-body font-medium hover:bg-yellow-400/20 transition-all flex items-center justify-center gap-2'><MdOutlineMailOutline size={18} />Email</button>
                        <button className='flex-1 px-2 py-2 rounded-md bg-gray-400/10 text-gray-300 border border-gray-400/30 text-sm font-body font-medium hover:bg-gray-400/20 transition-all flex items-center justify-center gap-2'><MdAddIcCall size={18} />Call</button>
                    </div>
                </div>

                <div className='space-y-3'>
                    <p className='text-secondary/40 uppercase font-body tracking-wider text-xs'>Internal notes</p>
                    <textarea name="" id="" placeholder='Add a private note about this lead...' className='bg-surface-container h-28 rounded-xl w-full p-4 text-sm text-secondary font-body font-medium resize-none outline-none'></textarea>
                </div>

                <div className='flex items-center gap-2'>
                    <button className='py-1 px-2 bg-primary-container flex-1 rounded-md text-md uppercase font-body font-bold'>Book</button>
                    <button className='py-1 px-2 bg-primary-container flex-1 rounded-md text-md uppercase font-body font-bold'>Reject</button>
                </div>



            </div>
        </div>
    )
}

export default EnquiryDetailBar