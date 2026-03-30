import { motion } from "motion/react"

const AboutHero = () => {
  return (
    <div className='px-4 sm:px-[2vw] md:px-[3vw] mb-28 pt-12 pb-20'>
      <div className=' pt-12 md:pt-20 mt-10 font-[200] uppercase text-[5rem] md:text-[8rem] lg:text-[12rem]'>
        <motion.p
          className='leading-3 tracking-[-6px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          We
        </motion.p>
        <motion.p
          className='tracking-[-6px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          Serve
        </motion.p>
        <motion.p
          className='leading-4 tracking-[-6px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          Everyone*
        </motion.p>
      </div>
      <motion.p
        className=' mt-10 md:mt-16 lg:mt-20 text-[1rem] md:text-[1.5rem] lg:text-[1.8rem] italic font-medium tracking-[1px]'
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        *If you have a body,you are an athlete
      </motion.p>
    </div>
  )
}

export default AboutHero