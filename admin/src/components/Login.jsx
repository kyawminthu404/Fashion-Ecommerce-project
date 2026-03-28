import React, { useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Login = ({ setToken }) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      const response = await axios.post(backendUrl + '/api/user/adminLogin', { email, password });
      if (response.data.success) {
        toast.success(response.data.message);
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='flex justify-center items-center h-screen'>
      <form onSubmit={onSubmitHandler} className=' flex flex-col gap-3 w-80 bg-gray-50 border border-gray-100 shadow shadow-gray-400 rounded-md px-3 py-4'>
        <p className='text-base md:text-xl font-semibold mb-1'>Admin Panel</p>

        <div>
          <p className='text-sm md:text-base mb-1'>Email</p>
          <input onChange={(e) => setEmail(e.target.value)} value={email} required type="text" placeholder='your@gmail.com' className='w-full border border-gray-300 rounded-md px-2 py-2 text-sm md:text-base' />
        </div>

        <div>
          <p className='text-sm md:text-base mb-1'>Password</p>
          <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder='password' className='w-full border border-gray-300 rounded-md px-2 py-2 text-sm md:text-base' />
        </div>

        <hr className='my-2 md:my-3' />

        <button type='submit' className='bg-black text-white px-2 py-3 w-full text-sm md:text-base font-medium rounded-md'> Sign In </button>
      </form>
    </div>
  )
}

export default Login