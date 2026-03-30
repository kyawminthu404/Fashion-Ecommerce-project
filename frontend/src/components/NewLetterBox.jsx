import { motion } from "motion/react";

const NewLetterBox = () => {

  const onsubmitHandler = (e) => {
    e.preventDefault();
  }

  return (
   <motion.div
      className='text-center my-20 pt-28 pb-20 px-[3vw]'
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <p className='text-2xl font-semibold'> Subscribe now & get 20% off </p>
      <p className='text-sm font-semibold text-gray-400 mt-1'> Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      <form onSubmit={onsubmitHandler} action='' className='flex items-center gap-3 mx-auto border border-gray-700 pl-3 w-full md:w-[45%] my-6'>
        <input type="email" placeholder='Enter your email...' className='text-sm w-full md:flex-1 outline-none'/>
        <button className=' bg-black text-white text-sm px-5 py-3'> Subscribe </button>
      </form>

    </motion.div>
  )
}

export default NewLetterBox