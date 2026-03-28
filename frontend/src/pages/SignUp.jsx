import { useEffect, useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const SignUp = () => {

const { navigate, backendUrl, currentState, token, setToken, setCurrentState } = useContext(ShopContext);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onOnSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(backendUrl + '/api/user/register', { username, email, password });
      if (response.data.success) {
        toast.success(response.data.message);
        setCurrentState('sign up');
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if (token && currentState === 'sign up') {
      navigate('/login');
    }
  }, [token, currentState]);

  return (
    <>
      <title>SWD-Login</title>

      <link rel="icon" type="image/svg+xml" href="home_icon.png"/>

      <form onSubmit={onOnSubmitHandler} className='flex flex-col gap-2 m-auto justify-center items-center sm:max-w-96 w-full h-[70vh] mt-20 px-[3vw] sm:px-0'>
        <div className='inline-flex items-center gap-2 mb-6'>
          <p className='text-3xl md:text-4xl font-semibold'>Sign Up</p>
          <hr className='w-[4rem] h-[3px] border-none bg-gray-800 mt-2' />
        </div>

        <input type="text" onChange={(e) => setUsername(e.target.value)} value={username} required placeholder='Username...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' />

        <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} required placeholder='Email...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' />

        <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} required placeholder='Password...' className='w-full px-3 py-3 border border-gray-700 rounded-xl' />

        <button type='submit' className='py-3.5 mt-4 mb-1.5 w-full bg-black text-white font-medium rounded-xl'>Sign Up</button>

        <button className='py-3 w-full border border-black font-medium rounded-xl' onClick={() => {
          navigate('/login');
          setCurrentState('login');
        }}>Login Here</button>
      </form>
    </>
  )
}

export default SignUp