import { assets } from '../../assets/assets'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-[2.5fr_2fr_1fr] gap-y-10 mx-auto mb-10 py-20 gap-10 px-4 sm:px-[4vw]'>

      <motion.div
        className='lg:hidden w-full flex justify-center items-center lg:w-[300px]'
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: 30  }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <img src={assets.photo} alt="" className='w-[50%]' />
      </motion.div>

      <div className='w-full flex flex-col md:flex-row lg:hidden justify-between items-center'>
        <motion.div 
          className='w-full flex flex-col justify-around'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.nike} className='w-16 my-10' />
          <div>
            <p className='font-semibold text-sm mb-3 uppercase text-orange-700'>Make the ground shake</p>
            <p className='text-xs w-64 leading-6 mb-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptatem repellat atque enim molestias iusto quasi veritatis tempora amet sed, facilis alias adipisci eveniet sunt libero modi est. Dolorum, tempora?</p>
          </div>
        </motion.div>

        <motion.div 
          className='w-full flex flex-col justify-around items-end'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className='font-semibold mb-8 w-96 text-end'>
            <p className='text-[2rem] leading-none'>Nike</p>
            <p className='text-[1.5rem] text-orange-700'>Air jordan OG</p>
          </div>

          <div className='flex items-center space-x-10 gap-4 font-semibold'>
            <p className='text-[1rem]'>$250.45</p>
            <button className='uppercase bg-black text-white w-32 px-3 py-2.5 text-xs rounded-md'>Pre Order Now</button>
          </div>
        </motion.div>
      </div>

      <div className='hidden w-full lg:flex lg:flex-col lg:justify-around'>
        <motion.div
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.nike} className='w-20 my-10' />
        </motion.div>
        <motion.div
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='font-semibold mb-3 uppercase text-orange-700'>Make the ground shake</p>
          <p className='text-sm w-64 leading-6 mb-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptatem repellat atque enim molestias iusto quasi veritatis tempora amet sed, facilis alias adipisci eveniet sunt libero modi est. Dolorum, tempora?</p>
        </motion.div>
      </div>


      <motion.div
        className='hidden lg:flex w-full lg:w-[300px]'
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <img src={assets.photo} alt="" className='w-full' />
      </motion.div>


      <div className='hidden w-full lg:flex lg:flex-col lg:justify-around items-end'>
        <motion.div
          className='font-semibold mb-8 w-96 text-end'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='text-[3rem] leading-none'>Nike</p>
          <p className='text-[2rem] text-orange-700'>Air jordan OG</p>
        </motion.div>

        <motion.div
          className='flex items-center space-x-10 gap-4 font-semibold'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='text-[1.2rem]'>$250.45</p>
          <button className='uppercase bg-black text-white w-40 px-3 py-2.5 text-sm rounded-md'>Pre Order Now</button>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero