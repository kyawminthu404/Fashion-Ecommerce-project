import { motion } from 'motion/react'
import { assets } from '../../assets/assets'

const AboutSection = () => {
  return (
    <motion.div
      className='flex flex-col gap-3 md:flex-row md:justify-center md:items-center px-[3vw] md:px-[4vw] py-16 bg-black'
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <div className='text-white'>
        <img src={assets.savyKing} className='w-full md:w-[650px] mb-4' />

        <div className='w-full md:w-[650px]'>
          <p className='text-2xl md:text-4xl font-semibold my-7'>Savy King Is Playing for a Bigger Team Now</p>
          <p className='text-gray-500 text-sm md:text-base'>The Angel City FC Defender is back on the pitch after surviving an episode of cardiac arrest. Today, she’s playing for more than a zip code.</p>
        </div>
      </div>

      <div className='text-white'>
        <img src={assets.sophia} className='w-full md:w-[650px] mb-4' />

        <div className='w-full md:w-[650px]'>
          <p className='text-2xl md:text-4xl font-semibold my-7'>A New NWSL Season, a New Sophia Wilson</p>
          <p className='text-gray-500 text-sm md:text-base'>As the NWSL season kicks off, the all-league forward and Team USA star shares what’s shaped her pro football career so far, and what she wants next.</p>
        </div>
      </div>
    </motion.div>
  )
}

export default AboutSection