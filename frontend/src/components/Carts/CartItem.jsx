import { useContext } from 'react'
import { assets } from '../../assets/assets'
import { ShopContext } from '../../context/ShopContext'
import { motion } from 'motion/react'

const CartItem = ({ productData, item }) => {

  const { updateCartQuantity, removeCartItem } = useContext(ShopContext);

  const handleInputChange = (e) => {
    if (e.target.value === '' || e.target.value === 0) {
      return null;
    }

    const quantity = Number(e.target.value);
    updateCartQuantity(item._id, item.size, quantity);
  }

  return (
    <>
      <motion.div
        className='min-h-[250px]'
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <div className='grid grid-cols-[1fr_1.5fr] md:grid-cols-[1fr_2.2fr_1fr] gap-4 mt-6'>
          <img src={productData.image[0]} className='w-[200px]' />

          <div className='flex flex-col gap-2'>
            <p className='font-bold text-base md:text-[18px]'>{productData.name}</p>

            <p className='font-semibold text-gray-500 text-base md:text-[17px]'>Brand: {productData.brand}</p>

            <p className='md:hidden flex font-semibold text-base md:text-[17px]'>${productData.price}.00</p>

            <div className='text-gray-600 font-semibold cursor-pointer mb-3'>
              <p className='text-base md:text-[17px]'>Size: {item.size}</p>
              <p className={`${item.size.length > 2 ? 'w-24' : 'w-16'} h-[2px] border border-gray-600`}></p>
            </div>
          </div>

          <p className='hidden md:flex font-semibold text-base md:text-[17px]'>${productData.price}.00</p>
        </div>

        <div className='flex items-center gap-2 mt-4 mb-10'>
          <div className='flex justify-between items-center gap-2 w-32 px-4 py-2 rounded-full border border-gray-300'>
            <img onClick={() => removeCartItem(item._id, item.size, 0)} src={assets.bin_icon} className='w-4 cursor-pointer' />

            <div className='flex items-center gap-4'>
              <input onChange={handleInputChange} type='number' min={1} defaultValue={item.quantity} className='w-12 outline-none cursor-pointer font-semibold text-base md:text-[17px]' />
            </div>
          </div>

          <div className='flex justify-center items-center border border-gray-300 rounded-full px-2.5 py-[0.6rem]'>
            <img src={assets.heartIcon} className='w-4 cursor-pointer' />
          </div>
        </div>

        <hr className='w-[85%]' />
      </motion.div>
    </>
  )
}

export default CartItem