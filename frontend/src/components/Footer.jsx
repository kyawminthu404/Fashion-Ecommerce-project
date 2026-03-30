import { useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react';

const Footer = () => {

  const [showHelp, setShowHelp] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false)

  return (
    <div className='px-[1vw] sm:px-[2vw] md:px-[3vw]'>
      <hr />

      <div className='py-14 px-2 md:px-0 text-sm font-medium grid grid-cols-1 items-start md:grid-cols-[3.5fr_2fr_3fr_1fr] gap-y-4 md:gap-y-6'>
        <motion.div
          className='flex flex-col gap-2'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.logo} className='w-24 md:w-32' />
          <p className='text-gray-600 w-full md:w-[350px] tracking-wider leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, tenetur. Quos quidem, explicabo repellat consequuntur debitis molestiae iure? Illum minima recusandae vero odit quam ea cum eum, quaerat aperiam dolor.</p>
        </motion.div>

        <hr className='md:hidden' />

        <motion.div
          onClick={() => setShowHelp(!showHelp)}
          className='flex flex-col gap-4 md:mt-4'
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='text-base md:text-sm cursor-pointer mb-4 mt-4 md:mt-0 md:mb-6 flex justify-between'>Help
            <img src={assets.dropdown_icon} alt="" className={`h-4 md:hidden ${showHelp ? 'rotate-90' : ''}`} />
          </p>

          <ul className={`text-gray-600 md:flex md:flex-col md:gap-3 ${showHelp ? 'flex flex-col gap-4' : 'hidden'} transition-all`}>
            <li>Get Help</li>
            <li>Order Status</li>
            <li>Shipping and Delivery</li>
            <li>Payment Options</li>
            <li>Contact Us</li>
          </ul>
        </motion.div>

        <hr className='md:hidden' />

        <motion.div 
          onClick={() => setShowPolicy(!showPolicy)} 
          className='flex flex-col gap-4 md:mt-4'
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='text-base md:text-sm cursor-pointer mb-4 mt-4 md:mt-0 md:mb-6 flex justify-between'>Company
            <img src={assets.dropdown_icon} alt="" className={`h-4 md:hidden ${showPolicy ? 'rotate-90' : ''}`} />
          </p>
          <ul className={`text-gray-600 md:flex md:flex-col md:gap-3 ${showPolicy ? 'flex flex-col gap-4' : 'hidden'} transition-all`}>
            <li>Home</li>
            <li>Collections</li>
            <li>About Us</li>
            <li>Shop</li>
            <li>Shoes & Sneakers</li>
            <li>Clothings</li>
            <li>Sports</li>
            <li>Best Sellers</li>
          </ul>
        </motion.div>

        <hr className='md:hidden' />

        <motion.div
          className='flex items-center gap-2 mt-10 md:mt-4'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.worldIcon} alt="" className='w-5' />
          <p>Myanmar</p>
        </motion.div>
      </div>

      <div className='mx-auto py-4 pb-[7rem] text-center text-gray-800'>
        <p className='tracking-wide'>© 2026 SWD, Inc. All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer