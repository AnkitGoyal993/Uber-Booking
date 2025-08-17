import React,{useState} from 'react'
import { Link } from 'react-router-dom'
const UserLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userData, setUserData] = useState({});
    const submitHandler = (e) =>{ 
        e.preventDefault();
        setUserData({
            email: email,
            password: password
        })
         
         setEmail('');
         setPassword('');
           
    }
  return (
    <div className='p-7 flex flex-col justify-between h-screen  '>
        <div>
             <img className='w-20 mb-10' src="https://animationvisarts.com/wp-content/uploads/2023/10/image-15.png" alt="" />
        <form onSubmit={(e)=>submitHandler(e)}>
            <h3 className=' text-lg mb-2 font-medium'>What's your email</h3>
            <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className=' bg-[#eeeeee] rounded mb-7 px-4 py-2 border w-full text-lg placeholder:text:base'
                placeholder='email@example.com' 
            />
            <h3 className=' text-lg mb-2 font-medium'>Enter Password</h3>
            <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                 className=' bg-[#eeeeee] rounded mb-7 px-4 py-2 border w-full text-lg placeholder:text:base'
                placeholder='password' 
            />
            <button  className=' bg-[#111] text-white font-semibold rounded mb-2 px-4 py-2   w-full text-lg placeholder:text:base'>Login</button>
            <p className='text-center'>New here? <Link to='/signup' className="text-blue-700">Create new Account</Link></p>
        </form>
        </div>
        <div>
            <Link to="/captain-login" className='flex items-center justify-center bg-[#10b461] text-white font-semibold rounded mb-7 px-4 py-2 w-full text-lg placeholder:text:base'>
                Sign in as Captain
            </Link>
        </div>
    </div>
  )
}

export default UserLogin
