import React from 'react'
import { Link } from 'react-router-dom'
const UserSignup = () => {

    const [firstName, setFirstName] = React.useState('');
    const [lastName, setLastName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [userData, setUserData] = React.useState({});
    const submitHandler = (e) => {
        e.preventDefault(); 
        setUserData({
            fullName:{

                firstName: firstName,
                lastName: lastName,
            },
            email: email,
            password: password
        }) 
        setFirstName('');
        setLastName('');
        setEmail('');
        setPassword('');
    }

  return (
     <div className='p-7 flex flex-col justify-between h-screen  '>
            <div>
                 <img className='w-20 mb-10' src="https://animationvisarts.com/wp-content/uploads/2023/10/image-15.png" alt="" />
            <form onSubmit={(e)=> submitHandler(e)} >
                <h3 className=' text-base mb-2 font-medium'>What's your name</h3>
                <div className='flex gap-4'>
                    <input 
                    type="text" 
                    required  
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className=' bg-[#eeeeee] rounded mb-5 px-4 py-2 border w-full text-base placeholder:text:small'
                    placeholder='First Name' 
                    />
                    <input 
                    type="text" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className=' bg-[#eeeeee] rounded mb-5 px-4 py-2 border w-full text-base placeholder:text:small'
                    placeholder='Last Name' 
                    />
                </div>
                <h3 className=' text-base mb-2 font-medium'>What's your email</h3>
                <input 
                    type="email" 
                    required  
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className=' bg-[#eeeeee] rounded mb-5 px-4 py-2 border w-full text-base placeholder:text:small'
                    placeholder='email@example.com' 
                />
                <h3 className=' text-base mb-2 font-medium'>Enter Password</h3>
                <input 
                    type="password" 
                    required  
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                     className=' bg-[#eeeeee] rounded mb-5 px-4 py-2 border w-full text-base placeholder:text:small'
                    placeholder='password' 
                />
                <button  className=' bg-[#111] text-white font-semibold rounded mb-2 px-4 py-2   w-full text-base placeholder:text:small'>Login</button>
                <p className='text-center'>Already have a account? <Link to='/login' className="text-blue-700">Login here</Link></p>
            </form>
            </div>
            <div>
                <p className='text-[10px] leading-tight'>By proceeding, you consent to get calls, WhatsApp or SMS messages, including by automated means, from Rapido and its affiliates to the number provided.</p>
            </div>
        </div>
  )
}

export default UserSignup
