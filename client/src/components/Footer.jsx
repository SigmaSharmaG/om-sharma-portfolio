import React from 'react'

const Footer = () => {
    const links = [
        // { label: "Home", path: "/" },
        { label: "Portfolio", path: "/portfolio" },
        { label: "Services", path: "/services" },
        { label: "About", path: "/about" },
        { label: "Contact", path: "/contact" },
    ]
    return (
        <div className='bg-[#050505] text-white px-12 border-t border-gray-800 py-20 space-y-20 '>
            <div className='flex w-full max-w-7xl mx-auto flex-col md:flex-row gap-10 justify-between'>
                <div className='max-w-sm space-y-5'>
                    <p className='text-2xl font-semibold '>Om Sharma Photography</p>
                    <p className='font-thin text-gray-300'>Capturing the extraordinary in every moment. Fine art & editorial photography.</p>
                </div>

                {/* Quick links */}
                <div>
                    <div className='flex flex-col gap-2'>
                        <p className='uppercase'>Quick Links</p>
                        {
                            links.map((link) => {
                                return <li className='list-none text-gray-300 font-thin'>
                                    <a href="#">{link.label}</a>
                                </li>
                            })
                        }
                    </div>
                </div>

                {/* Get in touch */}
                <div className='flex flex-col gap-1'>
                    <p className='uppercase'>Get in touch</p>
                    <p className='font-thin text-gray-300'>omsharmaphotography@gmail.com</p>
                    <p className='font-thin text-gray-300'>9876544321</p>
                    <p className='font-thin text-gray-300'>@omsharmaphotography</p>
                </div>
            </div>
            <div className='border-t border-gray-800'>
                <p className='text-center font-thin mt-10'>
                    Om Sharma Photography <br /> All copyright reserves
                </p>
                <p className='text-center font-thin mt-10'>
                    Garvit Developments
                </p>
            </div>
        </div>
    )
}

export default Footer