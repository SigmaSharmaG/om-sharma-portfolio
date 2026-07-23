import React from 'react'
import { Search, Bell } from 'lucide-react'
const Header = () => {
    return (
        <div className='w-full bg-surface-dim py-6 px-8 border-b border-surface-container flex items-center justify-between'>
            <div className='relative'>
                <span className='absolute top-2.5 left-3 text-tertiary'><Search size={18} /></span>
                <input type="text" placeholder='Search hero assets... ' className='bg-surface-low w-full rounded-2xl py-2 px-10 text-tertiary text-body-md font-body outline-none' />
            </div>
            <div className='flex items-center gap-5'>
                <button className='text-tertiary flex items-center'><Bell /></button>

                <div className='hidden md:flex items-center gap-2 pl-6 border-l border-surface-container'>
                    <div className='text-right'>
                        <p className='text-tertiary font-semibold text-md'>Om Sharma</p>
                        <p className='text-tertiary-container text-xs uppercase font-semibold tracking-wide'>Admin</p>
                    </div>
                    <div className='w-10 h-10 rounded-full bg-primary'>
                        {/* Avatar */}
                    </div>
                </div>
            </div>
        </div>
    )
}

// TODO : remove the profile for mobile view, decrease the padding

export default Header