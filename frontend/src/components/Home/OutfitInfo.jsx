import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

const OutfitInfo = () => {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 cursor-pointer'>
      <motion.div
        className='relative'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <img src={assets.menOutfit} className='w-[810px]' />
        <div className='absolute bottom-[10rem] md:bottom-[12rem] lg:bottom-[2rem] left-[3rem] md:left-[5rem] lg:left-[2rem] font-semibold'>
          <p className=' text-[15px] md:text-[20px]'>Unisex Black Vapor Tracksuit</p>
          <p className=' text-[1rem] md:text-[2rem]'>Best Stylish Fit For 2026</p>
          <Link to={'/shop'}>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        className='relative'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <img src={assets.womenOutfit} className='w-[810px]' />
        <div className='absolute top-[10rem] left-[10rem] sm:top-[2rem] sm:left-[22rem] lg:left-[20rem] font-semibold'>
          <p className=' text-[15px] md:text-[20px]'>Unisex Black Vapor Tracksuit</p>
          <p className=' text-[1rem] md:text-[2rem]'>Best Stylish Fit For 2026</p>
          <Link to={'/shop'}>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default OutfitInfo