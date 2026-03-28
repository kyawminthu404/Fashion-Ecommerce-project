import { motion } from 'motion/react'
import Title from '../Title'

const Benefits = () => {
  return (
    <div className='px-4 sm:px-[2vw] md:px-[3vw]]'>
      <motion.div
        className='text-3xl pt-32 pb-4'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </motion.div>

      <motion.div
        className=' flex flex-col md:flex-row mb-32 font-semibold'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <div className=' flex flex-col gap-5 px-10 md:px-16 py-8 md:py-14 border text-sm'>
          <b>Quantity Assurance: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
        </div>

        <div className=' flex flex-col gap-5 px-10 md:px-16 py-8 md:py-14 border text-sm'>
          <b>Convenience: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
        </div>

        <div className=' flex flex-col gap-5 px-10 md:px-16 py-8 md:py-14 border text-sm'>
          <b>Exceptional Customer Service: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
        </div>
      </motion.div>
    </div>
  )
}

export default Benefits