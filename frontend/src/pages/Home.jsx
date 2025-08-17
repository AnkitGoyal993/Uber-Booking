import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div>
        <div className='h-screen pt-8 w-full bg-cover bg-[url(https://plus.unsplash.com/premium_photo-1736675591749-c2fc338f5953?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] flex justify-between flex-col'>
           <img className='w-20 ml-8' src="https://animationvisarts.com/wp-content/uploads/2023/10/image-15.png" alt="" />
            <div className=' bg-white py-4 px-4 pb-7'>
                <h2 className='text-2xl font-bold'>Get Started Ride Bro!!</h2>
                <Link to='/login'  className=' flex items-center justify-center w-full bg-black text-white rounded py-3 mt-4'>Continue</Link>
            </div>
        </div>
    </div>
  )
}

export default Home
