import { motion } from 'motion/react'
import { assets } from '../../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col gap-12 md:gap-2 md:flex-row md:justify-evenly text-center text-xs sm:text-sm md:text-base pt-10 pb-20 my-40'
    >

      <motion.div
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <img src={assets.exchange_icon} alt="exchange-icon" className='m-auto w-12 mb-5' />
        <p className='font-semibold'> Easy Exchange Policy </p>
        <p className='text-gray-400'> We offer hassle free exchange policy</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <img src={assets.quality_icon} alt="quality-icon" className='m-auto w-12 mb-5' />
        <p className='font-semibold'> 7 Days Return Policy </p>
        <p className='text-gray-400'> We offer 7 days free exchange policy</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <img src={assets.support_img} alt="support-image" className='m-auto w-12 mb-5' />
        <p className='font-semibold'> Best Customers Support </p>
        <p className='text-gray-400'>We provide 24/7 customers support </p>
      </motion.div>

    </div>
  )
}

export default OurPolicy