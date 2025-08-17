import React from 'react'
import { Link } from 'react-router-dom' 
const CaptainSignup = () => {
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
                 <img className='w-25 mb-[14px]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4q0Ek5r-0jySgkOF2hmdp1La6Co93oUvfyw&s" alt="" />
            <form onSubmit={(e)=> submitHandler(e)} >
                <h3 className=' text-base mb-2 font-medium'>What's our Captain's name</h3>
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
                <h3 className=' text-base mb-2 font-medium'>What's our Captain's email</h3>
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
                <p className='text-center'>Already have a account? <Link to='/captain-login' className="text-blue-700">Login here</Link></p>
            </form>
            </div>
            <div>
                <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy Plicy</span> and <span className='underline'>Terms of Service apply</span>.</p>
            </div>
        </div>
  )
}

export default CaptainSignup
