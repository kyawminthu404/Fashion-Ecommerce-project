import { motion } from "motion/react"
import { useContext } from "react"
import { ShopContext } from "../../context/ShopContext"

const OrderItems = ({ item, order }) => {

  const { currency, fetchingOrderDatainUser } = useContext(ShopContext);

  return (
    <motion.div
      className='grid grid-cols-1 gap-y-3 md:grid-cols-[2fr_2.6fr_0.3fr] md:gap-x-4 border-t rounded-xl shadow-sm shadow-gray-400 text-sm md:text-base'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <div className='flex gap-4'>
        <img src={item.image[0]} className='w-[130px] md:w-[180px] rounded-tl-lg md:rounded-l-xl' />

        <div className='w-[300px] flex flex-col gap-1 md:gap-2 mt-2 font-medium'>
          <p className='font-bold text-sm md:text-xl'>{item.name}</p>
          <p className='font-semibold text-sm md:text-base'>{currency}{item.price}</p>
          <p className='font-semibold text-sm md:text-base'>Size: {item.size}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className='flex items-center gap-2 font-semibold ml-2'>
          <p className='min-w-3 h-3 bg-green-600 rounded-full md:mt-0.5'></p>
          <p>{order.status}</p>
        </div>

        <div onClick={fetchingOrderDatainUser} className='cursor-pointer px-2 py-2 md:py-0 md:my-auto font-semibold'>
          <button className='w-[6rem] text-xs md:text-base md:w-[9rem] border border-gray-400 rounded-xl px-3 py-3'>Track Order</button>
        </div>
      </div>
    </motion.div>
  )
}

export default OrderItems