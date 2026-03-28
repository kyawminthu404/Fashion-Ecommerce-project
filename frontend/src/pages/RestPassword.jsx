import { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios'
import { toast } from 'react-toastify'

const RestPassword = () => {

  const { navigate, backendUrl } = useContext(ShopContext);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      const response = await axios.post(backendUrl + '/api/user/update',
        {
          email,
          newPassword,
          password
        }
      );

      if (response.data.success) {
        navigate('/login');
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <title>Rest Password</title>

      <link rel="icon" type="image/svg+xml" href="home_icon.png"/>

      <form onSubmit={onSubmitHandler} className='flex flex-col gap-2 m-auto justify-center items-center sm:max-w-96 w-full h-[80vh] mt-20 px-[3vw] sm:px-0'>

        <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='Comfirm your email...' className='w-full px-3 py-3 border border-gray-700 rounded-xl mb-6' required />

        <div className='flex flex-col gap-3 w-full'>

          <div className='inline-flex items-center gap-2'>
            <p className='text-base font-semibold'>Create New Password</p>
            <hr className='w-[3rem] h-[2px] mb-1 border-none bg-gray-800 mt-2' />
          </div>

          <input type="password" onChange={(e) => setNewPassword(e.target.value)} value={newPassword} placeholder='Set up your new password...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' required />
          <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder='Comfirm your new password...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' required />
        </div>

        <hr />

        <button type='submit' className='py-3.5 mt-4 mb-1.5 w-full bg-black text-white font-medium rounded-xl'>Create New Password</button>


      </form>
    </>
  )
}

export default RestPassword