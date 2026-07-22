import React from 'react'

const Login = () => {
  return (
    <div className='h-screen bg-surface-lowest flex flex-col items-center justify-center '>
      <div className='mb-10'>
        <h2 className='font-display text-4xl uppercase text-primary font-semibold tracking-wide'>Om Sharma</h2>
        <p className='text-tertiary-container uppercase text-sm font-semibold tracking-wide text-center'>Photography</p>
      </div>
      <div className=' bg-surface pb-10 rounded-2xl p-5'>
        <h2 className='text-2xl text-primary font-bold p-4'>CMS <span className='text-gray-500'>•</span> <span className='text-secondary'>Admin Portal</span></h2>
        <form action="" className='p-4 space-y-2'>
          <div className='flex flex-col'>
            <label htmlFor="" className='text-md font-body text-secondary py-2'>Email</label>
            <input type="text" placeholder='Email' className='text-secondary w-md py-2 px-2 border rounded-md border-surface-variant/50 outline-none' />

          </div>
          <div className='flex flex-col'>
            <label htmlFor="" className='text-md font-body text-secondary py-2'>Password</label>
            <input type="text" placeholder='Password' className='text-secondary w-md py-2 px-2 border rounded-md border-surface-variant/50 outline-none ' />
            <p className='text-secondary/80 font-bold text-sm font-body py-2'>Forgot Password</p>

          </div>


          <button className='text-surface font-bold font-body w-full rounded-md text-center text-lg bg-primary-container py-1 mt-5'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login