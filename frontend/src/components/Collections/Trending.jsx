import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import Title from '../Title'
import { motion } from 'motion/react'

const Trending = () => {
  return (
    <div className='px-[3vw] sm:px-[4vw] md:px-[5vw] lg:pr-2 lg:pl-[2vw] py-10'>
      <motion.div
        className=' text-[22px] md:text-[25px] mb-8'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Title text1={'Trending'} text2={'Now'} />
      </motion.div>

      <motion.div
        className='overflow-x-auto overflow-y-hidden flex gap-6 gap-x-3 font-semibold'
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className='relative min-w-[377px]'>
          <img src={assets.football} />
          <div className=' absolute bottom-[2rem] left-[2rem] text-white'>
            <p className='md:text-lg mb-1'>Attack Pack</p>
            <p className='text-xl md:text-2xl mb-1'>Tiempo Joins the Attack</p>
            <Link to={'/sports'} className=' cursor-pointer'>
              <button className='bg-white text-black rounded-full px-3 py-2 w-20 mt-1'>Shop</button>
            </Link>
          </div>
        </div>

        <div
          className='relative min-w-[377px]'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <img src={assets.basketball} />
          <div className=' absolute bottom-[2rem] left-[2rem] text-white'>
            <p className='md:text-lg mb-1'>Structure Plus</p>
            <p className='text-xl md:text-2xl mb-1'>Playing Basketball For Fun</p>
            <Link to={'/sports'} className=' cursor-pointer'>
              <button className='bg-white text-black rounded-full px-3 py-2 w-20 mt-1'>Shop</button>
            </Link>
          </div>
        </div>

        <div
          className='relative min-w-[377px]'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <img src={assets.streetWear} />
          <div className=' absolute bottom-[2rem] left-[2rem] text-white'>
            <p className='md:text-lg mb-1'>Winter Wear</p>
            <p className='text-xl md:text-2xl mb-1'>Layers for Chiller Days</p>
            <Link to={'/clothing'} className=' cursor-pointer'>
              <button className='bg-white text-black rounded-full px-3 py-2 w-20 mt-1'>Shop</button>
            </Link>
          </div>
        </div>

        <div
          className='relative min-w-[377px]'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <img src={assets.gymWear} />
          <div className=' absolute bottom-[2rem] left-[2rem] text-white'>
            <p className='md:text-lg mb-1'>Nike Pro ADV</p>
            <p className='text-xl md:text-2xl mb-1'>Train Like a Pro</p>
            <Link to={'/shoes'} className=' cursor-pointer'>
              <button className='bg-white text-black rounded-full px-3 py-2 w-20 mt-1'>Shop</button>
            </Link>
          </div>
        </div>

        <div
          className='relative min-w-[377px]'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <img src={assets.trendSneaker} />
          <div className=' absolute bottom-[2rem] left-[2rem] text-white'>
            <p className='md:text-lg mb-1'>Trend Sneakers</p>
            <p className='text-xl md:text-2xl mb-1'>Best Quality For People</p>
            <Link to={'/shoes'} className=' cursor-pointer'>
              <button className='bg-white text-black rounded-full px-3 py-2 w-20 mt-1'>Shop</button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Trending