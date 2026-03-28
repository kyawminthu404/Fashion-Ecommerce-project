import { assets } from '../../assets/assets'
import { motion } from 'motion/react'

const OurContact = () => {
  return (
    <div className='flex flex-col gap-10 md:grid md:grid-cols-[2fr_2fr_3fr] items-start'>
      <motion.div
        className='flex md:flex-col gap-6 md:gap-0 items-start'
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <img src={assets.message} className=' w-[42px] mt-1.5 md:mb-6' />
        <div className='font-semibold text-lg'>
          <p>Chat with us</p>
          <p>Products & Orders</p>
          <p className='my-1.5'>4 am - 11 pm PT</p>
          <p>7 days a week</p>
        </div>
      </motion.div>

      <motion.div
        className='flex md:flex-col gap-10 md:gap-0 items-start'
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <img src={assets.phone} className=' w-6 mt-1.5 md:mb-5' />
        <div className='font-semibold text-lg'>
          <p>Call us</p>
          <p>0-9876-543-210</p>
          <p className='my-1.5'>4 am - 11 pm PT</p>
          <p>7 days a week</p>
        </div>
      </motion.div>

      <motion.div
        className=' flex flex-col gap-5 items-start justify-center'
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <b className='font-semibold text-xl'> Our Store </b>
        <p> 24/5 street <br /> Thingankyun City, Yangon, Myanmar</p>
        <p> yujKim1024@gmail.com </p>
        <b className='font-semibold text-xl'> Careers at Forever </b>
        <p > Learn more about our teams and job openings.</p>
        <button className='text-sm px-8 py-3 hover:bg-black hover:text-white transition-all duration-500 border border-black'>Explore job</button>
      </motion.div>
    </div>
  )
}

export default OurContact