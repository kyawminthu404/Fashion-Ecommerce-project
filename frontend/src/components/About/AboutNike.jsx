import { assets } from '../../assets/assets'
import { motion } from 'motion/react'

const AboutNike = () => {
  return (
    <motion.div 
      className='bg-black text-white py-10'
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <motion.p 
        className='mb-5 md:mb-8 font-bold px-[1.5vw] text-2xl md:text-3xl'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        From the Archive
      </motion.p>

      <div className='px-[2vw] md:px-[3vw] flex flex-col gap-3 md:flex-row md:justify-center md:items-center'>
        <div>
          <img src={assets.innovator} className='w-full md:w-[650px] mb-4' />
 
          <div className='w-full md:w-[650px] h-[200px]'>
            <p className='text-2xl md:text-4xl font-semibold my-7'>Bill Bowerman: Nike’s Original Innovator</p>
            <p className='text-gray-500 text-sm md:text-base'>Nike co-founder Bill Bowerman's quest to create footwear to improve athlete performance is a driving force for Nike's ever-evolving approach to product innovation.</p>
          </div>
        </div>

        <div>
          <img src={assets.steve} className='w-full md:w-[650px] mb-4' />

          <div className='w-full md:w-[650px] h-[200px]'>
            <p className='text-2xl md:text-4xl font-semibold my-7' >How Steve Prefontaine Set the Pace for Nike</p>
            <p className='text-gray-500 text-sm md:text-base'>Prefontaine's competitive fire, gutsy race tactics and inherent charisma charmed crowds and inspired up-and-coming runners to give it their all.</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default AboutNike