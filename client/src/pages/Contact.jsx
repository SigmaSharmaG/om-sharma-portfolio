import React from 'react'
import Footer from '../components/Footer'
import { Mail, Phone, MapPin, } from 'lucide-react';


const Contact = () => {
    return (
        <div className='min-h-screen bg-[#050505] pt-30'>
            <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Contact</p>
            <h2 className='text-white text-4xl font-montserrat text-center mt-5'>Let's Contact</h2>
            <p className='text-center text-xs sm:text-sm text-white max-w-3xl mx-auto px-5 mt-5 font-light font-montserrat'>Ready to create something beautiful? Fill out the form below or reach out directly.</p>
            <div className='text-white grid grid-cols-1 md:grid-cols-[2fr_3fr] max-w-7xl mx-auto py-20 px-7 gap-10'>
                <div className='space-y-7'>
                    {/* Map */}
                    <h2 className='text-white text-3xl'>Get in touch</h2>
                    <div className='space-y-2 text-gray-500'>
                        <p className="flex items-center gap-2">
                            <Mail className="w-4 h-4 shrink-0 text-[#C5932A]" />
                            omsharmaphotography@gmail.com
                        </p>
                        <p className="flex items-center gap-2">
                            <Phone className="w-4 h-4 shrink-0 text-[#C5932A]" />
                            9876544321
                        </p>
                        <p className="flex items-center gap-2">
                            {/* <Instagram className="w-4 h-4 shrink-0" /> */}
                            <span className='text-[#C5932A]'>@</span> omsharmaphotography
                        </p>
                        <p className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 shrink-0 text-[#C5932A]" />
                            Agra, Uttar Pradesh
                        </p>
                    </div>
                    {/* <div className='h-86 md:h-111 w-full bg-gray-800'></div> */}
                    <div className='h-86 md:h-111 w-full'>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113973.5!2d78.0421!3d27.1767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39747121bce110c1%3A0x4d2cae71b9395f4f!2sAgra%2C+Uttar+Pradesh!5e0!3m2!1sen!2sin!4v1620000000000"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Om Sharma Photography Location"
                            className='rounded-sm'
                        ></iframe>
                    </div>
                </div>

                <div>
                    <form className='space-y-10'>

                        <div className='flex flex-col md:flex-row justify-between flex-wrap gap-10'>
                            <div className='flex flex-col flex-1'>
                                <label>Name</label>
                                <input type="text" className='border-b w-full text-white pt-4 pb-2 text-md outline-0 border-gray-700' placeholder='Your name' />
                            </div>
                            <div className='flex flex-col flex-1'>
                                <label>Email</label>
                                <input type="email" className='border-b w-full text-white pt-4 pb-2 text-md outline-0 border-gray-700' placeholder='Your email' />
                            </div>
                        </div>

                        <div className='flex flex-col md:flex-row justify-between flex-wrap gap-10'>
                            <div className='flex flex-col flex-1'>
                                <label>Phone</label>
                                <input type="text" className='border-b w-full text-white pt-4 pb-2 text-md outline-0 border-gray-700' placeholder='+91-99999-99999' />
                            </div>
                            <div className='flex flex-col flex-1'>
                                <label>Service</label>
                                <input type="text" className='border-b w-full text-white pt-4 pb-2 text-md outline-0 border-gray-700' placeholder='Your email' />
                            </div>
                        </div>

                        <div className='flex flex-col'>
                            <label>Preferred Date</label>
                            <input type="date" className='border-b text-white pt-4 pb-2 text-md outline-0 border-gray-700 w-full' placeholder='Your email' />
                        </div>

                        <div className=''>
                            <label>Message</label>
                            <textarea name="" id="" placeholder='Tell your message here...' className='w-full h-46  border-b border-amber-400 outline-0 resize-none mt-5'></textarea>
                        </div>

                        <button className='tracking-[2px] text-sm bg-[#C5932A] uppercase px-7 py-3 text-black font-semibold'>Send Message</button>

                    </form>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Contact