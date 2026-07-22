import React from 'react'

const Card = ({ title, desc, price, pros }) => {
    return (
        <div className='text-white p-7 border-[0.5px] border-gray-800 space-y-5 py-10 flex flex-col'>
            <p>Logo</p>
            <div>
                <h2 className='text-2xl'>{title}</h2>
                <p>{desc}</p>
            </div>

            <p className='text-2xl'>{price}</p>
            <div className='space-y-2'>
            {
                pros.map((info)=>{
                    return <p>{info}</p>
                })
            }
            </div>

            <a href="#" className='w-full block bg-[#C5932A] backdrop-blur-xl py-3 text-center mt-auto uppercase text-black font-semibold'>Book Now</a>

        </div>
    )
}

export default Card