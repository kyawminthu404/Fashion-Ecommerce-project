import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

const ProductItem = ({ id, name, image }) => {
  return (
    <Link to={`/product/${id}`} className='md:min-w-[450px] md:max-h-[550px]'>
      <motion.div 
        className='cursor-pointer'
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <div className='relative'>
          <img src={image[0]} className='w-full md:w-[430px] mb-2 md:mb-4' />
          <p className='w-44 md:w-52 text-center font-semibold text-xs md:text-[14px] md:leading-[20px] bg-black text-white px-3 py-3 rounded-2xl mb-2'>{name}</p>
        </div>
      </motion.div>
    </Link>
  )
}

export default ProductItem