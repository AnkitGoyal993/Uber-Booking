import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const CaptainLogin = () => {
   const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [captainData, setCaptainData] = useState({});
      const submitHandler = (e) =>{ 
          e.preventDefault();
          setCaptainData({
              email: email,
              password: password
          })
           
           setEmail('');
           setPassword('');
             
      }
    return (
      <div className='p-7 flex flex-col justify-between h-screen  '>
          <div>
               <img className='w-25 mb-[14px]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4q0Ek5r-0jySgkOF2hmdp1La6Co93oUvfyw&s" alt="" />
          <form onSubmit={(e)=>submitHandler(e)}>
              <h3 className=' text-lg mb-2 font-medium'>What's our Captain's email</h3>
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
              <p className='text-center'>Join a fleet? <Link to='/captain-signup' className="text-blue-700">Register as a Captain</Link></p>
          </form>
          </div>
          <div>
              <Link to="/login" className='flex items-center justify-center bg-[#d5622d] text-white font-semibold rounded mb-7 px-4 py-2 w-full text-lg placeholder:text:base'>
                  Sign in as User
              </Link>
          </div>
      </div>
    )
}

export default CaptainLogin
