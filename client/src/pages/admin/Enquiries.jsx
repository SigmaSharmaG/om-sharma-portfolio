import React, { useState } from 'react'
import { FaChevronRight } from "react-icons/fa";
import { IoFilterSharp } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { PiMoneyFill } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdAddIcCall } from "react-icons/md";
import EnquiryDetailBar from '../../components/dashboard/EnquiryDetailBar';



const Enquiries = () => {
  const [sidebar,setSidebar] = useState(false);
  return (
    <div className='w-full flex-1 p-8 space-y-10'>
      <div className='space-y-7 max-w-7xl mx-auto'>
        <div className='space-y-2'>
          <p className='text-xs font-thin font-body uppercase text-secondary/40 tracking-wider'>Om Sharma photography {" > "}<span className='text-primary-container/70'>Enquiries</span></p>
          <h2 className='font-display text-bold text-5xl text-secondary'>Client Enquiries</h2>
          <div className='flex items-center justify-between'>
            <p className='font-body text-sm text-secondary font-medium w-xl'>Manage your studio pipeline and lead conversion.</p>
            <button className='font-body text-sm font-medium text-secondary border border-surface-container py-2 px-4 rounded-md flex items-center gap-2'><IoFilterSharp />
              Filter</button>
          </div>
        </div>

        <div className='bg-surface-dim rounded-2xl border border-primary-container/10 p-4 pb-20'>
          <div className='grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr_1fr] gap-10 pb-5'>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Client name</p>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide '>Contact</p>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide px-2'>Service</p>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Budget</p>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Event Date</p>
            <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide '>Status</p>
          </div>

          <div className='grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr_1fr] gap-10 py-5 items-center border-b border-secondary/20 hover:bg-tertiary-container/10'>
            <div className='flex gap-3 items-center rounded-md'>
              <div className='h-7 w-7 rounded-full bg-primary-container'>
                {/* Avatar */}
              </div>
              <p className='text-md font-body text-secondary font-medium'>
                Robin D'suza
              </p>
            </div>

            <div>
              <p className='text-sm font-body text-secondary'>robin@gmail.com</p>
            </div>

            <div className='flex gap-2 items-center'>
              <p className='text-secondary font-body text-sm px-3 py-1 bg-surface-container rounded-2xl'>Wedding</p>
            </div>

            <p className='text-secondary font-body text-md'>₹ 50,000</p>

            <p className='text-secondary font-body text-md'>Jan 12, 2026</p>

            <div className='flex gap-2 items-center'>
              <div className='w-2.5 h-2.5 rounded-full bg-primary'></div>
              <p className='text-body text-primary uppercase text-xs font-medium'>New</p>
            </div>

            <button className='text-md text-secondary hover:text-primary-container transition-all' onClick={()=>setSidebar(!sidebar)}><FaChevronRight /></button>



          </div>

        </div>
      </div>

      {/* Right sidebar */}
      {
        sidebar && <EnquiryDetailBar sidebar={sidebar} setSidebar={setSidebar}/>
      }
      
    </div>
  )
}

export default Enquiries