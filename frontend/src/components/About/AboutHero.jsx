import { motion } from "motion/react"

const AboutHero = () => {
  return (
    <div className='px-4 sm:px-[2vw] md:px-[3vw] mb-28'>
      <div className='pt-20 mt-10 font-[200] uppercase text-[6rem] md:text-[8rem] lg:text-[12rem]'>
        <motion.p
          className='leading-3 tracking-[-8px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          We
        </motion.p>
        <motion.p
          className='tracking-[-8px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          Serve
        </motion.p>
        <motion.p
          className='leading-4 tracking-[-8px] lg:tracking-[-1rem]'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          Everyone*
        </motion.p>
      </div>
      <motion.p
        className='mt-20 text-[1.2rem] md:text-[1.5rem] ;g:text-[1.8rem] italic font-medium tracking-[1px]'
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