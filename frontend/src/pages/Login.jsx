import { useEffect, useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

  const { navigate, setCurrentState, currentState, token, setToken, backendUrl } = useContext(ShopContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(backendUrl + '/api/user/login', { email, password });

      if (response.data.success) {
        toast.success(response.data.message);
        setCurrentState('login');
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }


  useEffect(() => {
    if (token && currentState === 'login') {
      navigate('/');
    }
  }, [token, currentState]);

  return (
    <>
      <title>SWD-Login</title>

      <link rel="icon" type="image/svg+xml" href="home_icon.png"/>

      <form onSubmit={onSubmitHandler} className='flex flex-col gap-2 m-auto justify-center items-center sm:max-w-96 w-full h-[70vh] mt-20 px-[3vw] sm:px-0'>
        <div className='inline-flex items-center gap-2 mt-10 mb-6'>
          <p className='text-3xl md:text-4xl font-semibold'>Login</p>
          <hr className='w-[4rem] h-[3px] border-none bg-gray-800 mt-2' />
        </div>

        <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='Email...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' required />
        <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder='Password...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' required />

        <div className='w-full flex justify-between items-center text-sm mt-3 text-gray-900 cursor-pointer'>
          <p onClick={() => navigate('/restpassword')} className='underline underline-offset-2'>Forgot password?</p>

          <button className='underline underline-offset-2' onClick={() => {
            navigate('/sign-up');
            setCurrentState('sign up');
          }}>Create account</button>
        </div>

        <button type='submit' className='py-3.5 mt-4 mb-1.5 w-full bg-black text-white font-medium rounded-xl'>Sign In</button>


      </form>
    </>
  )
}

export default Login