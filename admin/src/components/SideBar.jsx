import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { motion } from 'motion/react'

const SideBar = () => {

  const [isMenuBarOpen, setIsMenuBarOpen] = useState(true);

  return (
    <>
      <motion.div
        className={`w-20 relative z-10 md:hidden transition-all ease-in-out duration-300 flex-shrink-0 min-h-screen border-r-2 `}
      >

        <div className='h-full'>
          <div className='pb-[2vw] flex-grow mt-[3.8rem]'>
            <NavLink to={'/'} className='flex justify-center items-center gap-3  border border-gray-300 px-3 py-3 border-t border-r-0 border-l-0'>
              <img src={assets.add_icon} className='w-7' />
            </NavLink>

            <NavLink to={'/list'} className='flex justify-center items-center gap-3 border border-gray-300 px-3 py-3 border-r-0 border-l-0'>
              <img src={assets.order_icon} className='w-6' />
            </NavLink>

            <NavLink to={'/orders'} className='flex justify-center items-center gap-3 border border-gray-300 px-3 py-3  border-r-0 border-l-0'>
              <img src={assets.order_icon} className='w-6' />
            </NavLink>
          </div>
        </div>
      </motion.div>

      <motion.div
        className={`${isMenuBarOpen ? 'w-64' : 'w-20'} relative z-10 hidden md:block transition-all ease-in-out duration-300 flex-shrink-0 min-h-screen border-r-2 ]`}
        animate={{ width: isMenuBarOpen ? 220 : 60 }}
      >

        <div className='h-full'>
          <button
            className={`p-2 ml-1 mt-2 hover:bg-gray-200 rounded-full transition-colors max-w-fit`}
            onClick={() => setIsMenuBarOpen(!isMenuBarOpen)}>
            <Menu size={24} />
          </button>

          <div className='py-[2vw] flex-grow mt-3'>
            <NavLink to={'/'} className='flex justify-center md:justify-normal items-center gap-3  border border-gray-300 pl-2.5 px-3 py-3 border-t border-r-0 border-l-0'>
              <img src={assets.add_icon} className='w-7' />
              {isMenuBarOpen && (
                <motion.span
                  className='whitespace-nowrap text-sm md:text-base font-medium'
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, delay: 0.3 }}
                >
                  Add Items
                </motion.span>
              )}
            </NavLink>

            <NavLink to={'/list'} className='flex justify-center md:justify-normal items-center gap-3 border border-gray-300 pl-3 px-3 py-3 border-r-0 border-l-0'>
              <img src={assets.order_icon} className='w-6' />
              {isMenuBarOpen && (
                <motion.span
                  className='whitespace-nowrap text-sm md:text-base font-medium'
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, delay: 0.3 }}
                >
                  List Items
                </motion.span>
              )}
            </NavLink>

            <NavLink to={'/orders'} className='flex justify-center md:justify-normal items-center gap-3 border border-gray-300 pl-3 px-3 py-3  border-r-0 border-l-0'>
              <img src={assets.order_icon} className='w-6' />
              {isMenuBarOpen && (
                <motion.span
                  className='whitespace-nowrap text-sm md:text-base font-medium'
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, delay: 0.3 }}
                >
                  Order Items
                </motion.span>
              )}
            </NavLink>
          </div>
        </div>
      </motion.div>
    </>
  )
}

export default SideBar