import React from 'react'
import Card from '../../components/Card'
import Footer from '../../components/Footer';
const Service = () => {
    const cards = [
        {
            title:'Essentials',
            desc:'Perfect for intimate sessions and small events',
            price:'$1,200',
            pros:["2-hour photo session",
                "50 edited high-res images",
                "Online gallery",
                "Print release",
                "1 location",
                ]
        },
        {
            title:'Signature',
            desc:'Our most popular package for weddings and special events',
            price:'$1,200',
            pros:["2-hour photo session",
                "50 edited high-res images",
                "Online gallery",
                "Print release",
                
                ]
        },
        {
            title:'Luxe',
            desc:'The ultimate premium experience with full-day coverage',
            price:'$1,200',
            pros:["2-hour photo session",
                "50 edited high-res images",
                "Online gallery",
                "Print release",
                
                ]
        }
    ];

    return (
        <div className='min-h-screen bg-[#050505] pt-30 space-y-20'>
            <div className='space-y-5'>
                <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Packages</p>
                <h2 className='text-white text-4xl font-montserrat text-center'>Services & Pricing</h2>
                <p className='text-center text-xs sm:text-xl text-white max-w-3xl mx-auto px-5 mt-10 font-light font-montserrat'>Choose the perfect package for your needs. Every session includes my signature editing style and personal attention..</p>
            </div>

            {/* Cards */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-7xl mx-auto px-10'>
                {
                    cards.map((card)=>{
                        return <Card title={card.title} desc={card.desc} price={card.price} pros={card.pros}/>
                    })
                }
            </div>

            <div className='space-y-5 pb-10'>
            <p className='uppercase text-[#C5932A] tracking-[4px] text-sm sm:text-md text-center'>Faq</p>
                <h2 className='text-white text-2xl md:text-4xl font-montserrat text-center'>Common Question</h2>
                {/* Arrodian */}
                <div className='max-w-3xl mx-auto space-y-1 px-7'>
                <p className='h-14 bg-gray-900'> </p>
                <p className='h-14 bg-gray-900'> </p>
                <p className='h-14 bg-gray-900'> </p>
                <p className='h-14 bg-gray-900'> </p>
                <p className='h-14 bg-gray-900'> </p>
                </div>

                <div className='flex flex-col justify-center items-center gap-4'>
                <p className='text-white text-2xl md:text-4xl font-montserrat text-center mt-20'>Need a Custom Package?</p>
                <p className='text-center text-xs sm:text-xl text-white max-w-3xl mx-auto px-5 font-light font-montserrat'>Let's create something tailored to your unique vision.</p>

                <a href="#" className='px-7 py-3 uppercase text-black font-semibold bg-[#C5932A] w-max mt-7'>Get in touch</a>
                </div>


            </div>

            


        </div>
    )
}

export default Service