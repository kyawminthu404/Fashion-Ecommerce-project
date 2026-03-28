import NavBar from '../components/NavBar'
import { assets } from '../assets/assets';
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';
import { motion } from 'motion/react';

const List = ({ token, list, fetchingProducts, setToken }) => {

  const removeList = async (id) => {
    try {
      const response = await axios.post(backendUrl + '/api/product/remove', { id }, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchingProducts();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='flex-1 overflow-auto relative z-10'>
      <NavBar setToken={setToken} />

      <div className='w-full px-2 md:px-5 my-5'>
        <motion.p
          className='mb-3 font-medium text-lg'
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          All Products List
        </motion.p>

        <div className='flex flex-col gap-2'>
          <div className='grid grid-cols-[1fr_2fr_1fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] px-3 py-2 bg-slate-200 text-xs md:text-sm'>
            <p>Image</p>
            <p>Product Name</p>
            <p>Price</p>
            <p className='hidden md:block'>Category</p>
            <p className='hidden md:block'>Brand</p>
            <p className='text-center'>Action</p>
          </div>

          {
            list.map((item, index) =>
              <motion.div
                key={index}
                className='grid grid-cols-[1fr_2fr_1fr_1fr] gap-2 md:gap-0 md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] px-3 py-2 text-xs md:text-sm'
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <img src={item.image[0]} className='w-20 md:w-24' />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p className='hidden md:block' >{item.category}</p>
                <p className='hidden md:block'>{item.brand}</p>
                <img onClick={() => removeList(item._id)} src={assets.bin_icon} className='w-5 cursor-pointer mx-auto' />
              </motion.div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default List