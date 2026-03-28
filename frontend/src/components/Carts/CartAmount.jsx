import { useContext } from 'react'
import Title from '../Title'
import { ShopContext } from '../../context/ShopContext'
import { motion } from 'motion/react'

const CartAmount = () => {

  const { getCartAmount, currency, delivery_fee } = useContext(ShopContext);

  return (
    <motion.div
      className='w-full mt-0 md:mt-5'
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <div className='mb-6 text-[25px]'>
        <Title text1={'Cart'} text2={'Summary'} />
      </div>

      <div className='flex flex-col gap-4 text-base my-4'>
        <div className='flex justify-between'>
          <p className='font-semibold'>SubTotal</p>
          <p>{currency}{getCartAmount()}.00</p>
        </div>

        <div className='flex justify-between'>
          <p className='font-semibold'>Shipping</p>
          <p>{currency}{delivery_fee}.00</p>
        </div>

        <hr />

        <div className='flex justify-between mb-3'>
          <p className='font-semibold'>Total</p>
          <p>{currency}{getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00</p>
        </div>
      </div>
    </motion.div>
  )
}

export default CartAmount