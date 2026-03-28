import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const NavBar = ({ setToken }) => {
  return (
    <div className='z-20 sticky top-0 w-full border-b bg-white flex justify-between items-center py-[1vw] px-[3vw] font-medium'>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <img src={assets.logo} className='w-24 lg:w-28'/>
      </motion.div>

      <motion.button 
        onClick={() => setToken('')} 
        className='bg-black text-white w-20 md:w-28 text-center cursor-pointer px-3 py-2 text-sm rounded-full'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        Logout
      </motion.button>
    </div>
  )
}

export default NavBar