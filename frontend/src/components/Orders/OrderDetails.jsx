import { useContext } from 'react'
import { assets } from '../../assets/assets'
import { motion } from 'motion/react'
import { ShopContext } from '../../context/ShopContext'
import OrderItems from './OrderItems'

const OrderDetails = ({ order }) => {

  const { currency, cancelOrder } = useContext(ShopContext);

  return (
    <div className='border-t rounded-lg shadow-sm shadow-gray-300 w-full px-4 py-3 pb-10 text-sm md:text-base mb-8'>
      <div className='flex justify-between items-center font-semibold mb-4'>
        <motion.div
          className='flex items-center gap-2 text-sm md:text-base'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <img src={assets.cart_icon} className='w-5' />
          <p className=' mt-1 uppercase md:hidden'>{order._id.slice(20,26)}</p>
          <p className=' mt-1 uppercase hidden md:block'>{order._id}</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
          className=' mt-1'
        >
          Amount: {currency}{order.amount}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
          className='mt-1'
        >
          Payment: {order.paymentMethod}
        </motion.p>

        <motion.button
          onClick={() => cancelOrder(order._id)}
          className='hidden md:block bg-red-700 hover:bg-red-600 w-28 px-3 py-3 cursor-pointer text-xs text-white rounded-lg'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          Cannel Order
        </motion.button>
      </div>

      <motion.div
        className='hidden md:grid md:grid-cols-[3fr_3fr_0.9fr] md:gap-6 mx-[2vw] border-t rounded-lg shadow-sm shadow-gray-300 px-4 py-3 text-base mb-4 font-semibold'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <div className='flex items-center gap-2'>
          <img src={assets.deliveryIcon} className='w-7' />
          <p>Yangon,Myanmar</p>
        </div>

        <div>
          <p>Date: <span>{new Date(order.date).toLocaleDateString()}</span></p>
        </div>

        <div className='flex items-center gap-2'>
          <img src={assets.mapIcon} className='w-4' />
          <p className='w-[200px]'>{order.address.city},{order.address.state},{order.address.country}</p>
        </div>
      </motion.div>

      <div className='text-sm flex flex-col md:hidden w-full gap-3 mb-4 font-semibold'>
        <motion.div
          className='flex justify-center items-center gap-2 border-t rounded-lg shadow-sm shadow-gray-300 px-4 py-3'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.deliveryIcon} className='w-6' />
          <p>Yangon,Myanmar</p>
        </motion.div>

        <motion.div
          className='flex justify-center items-center border-t rounded-lg shadow-sm shadow-gray-300 px-4 py-3'
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p>Date: <span>{new Date(order.date).toLocaleDateString()}</span></p>
        </motion.div>

        <motion.div
          className='flex justify-center items-center gap-2 border-t rounded-lg shadow-sm shadow-gray-300 px-4 py-3'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.mapIcon} className='w-3' />
          <p>{order.address.city},{order.address.state},{order.address.country}</p>
        </motion.div>
      </div>


      <div className='flex flex-col gap-5 mb-4'>
        {
          order.items.map((item, index) =>
            <OrderItems key={index} item={item} order={order}/>
          )
        }
      </div>

      <button onClick={() => cancelOrder(order._id)} className='md:hidden w-full bg-red-700 hover:bg-red-600 px-3 py-3 cursor-pointer text-xs text-white rounded-lg'>Cannel Order</button>
    </div>
  )
}

export default OrderDetails