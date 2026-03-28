import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

const LatestInfo = () => {
  return (
    <motion.div
      className='pb-10 grid grid-cols-1 md:grid-cols-2 gap-2 gap-x-4 gap-y-4 px-[2vw]'
    >
      <Link to={'/clothing'}>
        <motion.div
          className='relative'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img src={assets.sportWear} />
          <div className='absolute bottom-[2rem] left-[2rem] font-semibold'>
            <p className='text-[20px]'>Nike Sport Wears </p>
            <p className='text-[1.5rem] lg:text-[2rem]'>Attack the impossible </p>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </div>
        </motion.div>
      </Link>

      <Link to={'/clothing'}>
        <motion.div
          className='relative'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img src={assets.winterWear} />
          <div className='absolute bottom-[2rem] right-[0.5rem] lg:right-[2rem] font-semibold text-white'>
            <p className='text-[20px]'>Nike Winter Wears </p>
            <p className='text-[1.5rem] lg:text-[2rem]'>Layers for Chiller Days</p>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </div>
        </motion.div>
      </Link>

      <Link to={'/sports'}>
        <motion.div
          className='relative'
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0, }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img src={assets.sportShoes} />
          <div className='absolute bottom-[2rem] left-[2rem] font-semibold text-white'>
            <p className='text-[20px]'>Nike Sport Shoes </p>
            <p className='text-[1.5rem] lg:text-[2rem]'>Run Anyway</p>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </div>
        </motion.div>
      </Link>

      <Link to={'/shoes'}>
        <motion.div
          className='relative'
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img src={assets.allSneakers} />
          <div className='absolute bottom-[2rem] right-[0.5rem] lg:right-[2rem] font-semibold text-white'>
            <p className='text-[20px]'>Sneakers Collections</p>
            <p className='text-[1.2rem] lg:text-[2rem]'>Best Products For Sneakers</p>
            <button className='bg-slate-50 text-black rounded-full py-2 w-24 mt-2 text-[18px]'>Shop</button>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default LatestInfo