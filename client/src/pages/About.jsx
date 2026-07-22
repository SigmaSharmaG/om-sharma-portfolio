import React from 'react'
import ombhaiya from '../assets/img1p.jpg'
import Footer from '../components/Footer'
const About = () => {
    return (
        <div className=' bg-[#050505]'>
            {/* About me */}
            <section className='grid grid-cols-1 md:grid-cols-2 gap-5 max-w-7xl mx-auto py-25 px-4 sm:px-10 min-h-screen'>
                <div className=''><img src={ombhaiya} alt="" className="w-full h-96 sm:h-146 object-cover rounded-2xl"
                /></div>
                <div className='text-left py-10 px-4 sm:px-10 space-y-5 text-white my-10'>
                    <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md'>About me</p>
                    <h2 className='text-white text-4xl font-montserrat'>The Artist Behind the Lens</h2>
                    <p className='text-white'>With over a decade of experience, I've dedicated my life to the art of visual storytelling. Based in the city of love - Agra, I travel worldwide to capture the most important moments in people's lives.
                    </p>
                    <p>
                        My approach blends documentary authenticity with fine art aesthetics. I believe every photograph should be a masterpiece — a window into a moment that will never come again.
                    </p>
                    <p>
                        From intimate weddings to high-fashion editorials, my work has been featured in publications including Vogue, Harper's Bazaar, and National Geographic.
                    </p>
                </div>
            </section>

            <div className='text-white text-center flex flex-wrap justify-center gap-25 px-4 py-30 bg-[#121212] md:text-2xl'>
                <div>
                    <p>12+</p>
                    <p>Years Experience</p>
                </div>
                <div>
                    <p>500+</p>
                    <p>Happy Clients</p>
                </div>
                <div>
                    <p>50K+</p>
                    <p>Photos Delivered</p>
                </div>
                <div>
                    <p>15+</p>
                    <p>Awards Won</p>
                </div>
            </div>

            <section className='space-y-5 py-20'>
                <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Philosophy</p>
                <h2 className='text-white text-3xl font-montserrat text-center'>Artistic Statement</h2>
                <p className='text-white max-w-xl mx-auto text-center mt-10 px-4'>"Photography is the art of making permanent what is fleeting. I don't just capture images — I preserve the essence of a moment, the whisper of an emotion, the poetry of light meeting shadow. Every frame is a love letter to the beauty that surrounds us."
                    </p>

                <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center mt-20'>Featured in</p>
                <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 mx-auto text-center gap-7 text-white my-10 px-10">
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                    <div className='py-4 border'>Vogue</div>
                </div>


            </section>

            <Footer />
        </div>
    )
}

export default About