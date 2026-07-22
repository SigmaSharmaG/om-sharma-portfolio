import React from 'react'
import { MoveVertical,Edit2,Trash2,Info} from 'lucide-react'
const Hero = () => {
    return (
        <div className='w-full flex-1 p-8 space-y-10'>
            <div className='space-y-7 max-w-7xl mx-auto'>
                <div className='space-y-2'>
                <p className='text-xs font-thin font-body uppercase text-secondary/40 tracking-wider'>Om Sharma photography {" > "}<span className='text-primary-container/70'>Hero slider</span></p>
                <h2 className='font-display text-bold text-5xl text-secondary'>Management</h2>
                <div className='flex items-center justify-between py-2'>
                    <p className='font-body text-sm text-secondary font-medium w-xl'>Curate and organize the visual gateway of your portfolio. Drag and drop to reorder the sequence of your high-impact hero photography.</p>
                    <button className='font-body text-xs font-bold text-gray-900 bg-primary-container py-3 px-6 rounded-2xl uppercase'>Add hero slide</button>
                </div>
                </div>

                <div className='bg-surface-dim rounded-2xl border border-primary-container/10 p-4'>
                    <div className='grid grid-cols-[1fr_2fr_3fr_2fr_3fr_2fr] gap-10'>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Ord</p>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide '>Image Preview</p>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Title / Subtitle</p>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Status</p>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide'>Created date</p>
                        <p className='text-sm font-body uppercase text-primary-container text-semibold tracking-wide '>Actions</p>
                    </div>

                    <div className='grid grid-cols-[1fr_2fr_3fr_2fr_3fr_2fr] gap-10 py-5 items-center'>
                        <MoveVertical/>
                        <div className='h-20 bg-surface-bright rounded-md'>
                            {/* Img */}
                        </div>

                        <div>
                            <p className='text-md font-display text-secondary font-medium'>Rashmi Wedding</p>
                            <p className='text-sm font-body text-secondary/60'>Pre-wedding</p>
                        </div>

                        <div className='flex gap-2 items-center'>
                        <button className='relative rounded-2xl bg-primary/80 w-11'>
                            <div className='h-5 w-5 rounded-full bg-secondary'></div>
                        </button>
                        <p className='text-secondary uppercase font-body text-sm'>Live</p>
                        </div>

                        <p className='text-secondary font-body text-md'>Jan 12, 2026</p>

                        <div className='flex gap-5'>
                            <button className='text-secondary hover:text-primary-container transition-all'><Edit2 size={17}/></button>
                            <button className='text-secondary hover:text-primary-container transition-all'><Trash2 size={17}/></button>
                        </div>
                        
                    </div>

                </div>

                <div className='flex items-center justify-center gap-4 bg-surface-dim rounded-2xl border border-primary-container/10 p-4'>
                <span className='text-primary-container'><Info/></span>
                    <p className='text-sm font-body text-secondary'>
                       Use the <span className='text-primary-container'>drag handles</span> on the left to quickly change the display sequence of your slides.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Hero