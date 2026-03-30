import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { motion } from 'motion/react';

const AllProducts = ({ search }) => {

  const { products } = useContext(ShopContext);
  const [filterProducts, setfilterProducts] = useState([]);
  const [sortType, setSortType] = useState('relavent');

  const applyProducts = () => {
    let productsCopy = products.slice();

    if (search) {
      productsCopy = productsCopy.filter(item => item.name.toLocaleLowerCase().includes(search));
    }

    setfilterProducts(productsCopy);
  }

  const sortProducts = () => {
    let fillterProductsCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setfilterProducts(fillterProductsCopy.sort((a, b) => a.price - b.price));
        break;

      case 'high-low':
        setfilterProducts(fillterProductsCopy.sort((a, b) => b.price - a.price));
        break;

      default:
        applyProducts();
        break;
    }

  }

  useEffect(() => {
    applyProducts();
  }, [products, search]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  return (
    <div className='px-[1.5vw] sm:px-[2.5vw] md:px-[3vw] mb-20'>
      <div className='flex justify-between items-center my-6 font-semibold'>
        <motion.p
          className='text-[16px] sm:text-[18px] md:text-2xl'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          Shoes & Clothing ({filterProducts.length} Products)
        </motion.p>

        <motion.select
          onChange={(e) => setSortType(e.target.value)}
          className='border border-gray-500 px-2 text-sm md:px-3 md:text-base py-2 cursor-pointer outline-none'
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          <option value="relavent"> Sort by: Relavent </option>
          <option value="low-high"> Sort by: Low to High </option>
          <option value="high-low"> Sort by: High to Low </option>
        </motion.select>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 gap-6 gap-y-10 gap-x-2 md:gap-x-6 overflow-hidden'>
        {
          filterProducts.map((item, index) =>
            <Link key={index} to={`/product/${item._id}`} className='md:min-w-[400px] md:max-h-[500px]'>
              <motion.div
                className='cursor-pointer'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <div>
                  <img src={item.image[0]} className='w-full md:w-[420px] mb-3' />
                  <div className='flex flex-col gap-1'>
                    <p className='font-bold text-xs md:text-base '>{item.name}</p>
                    <p className='font-semibold text-gray-500 text-xs md:text-base '>{item.description}</p>
                    <p className='font-semibold text-xs md:text-base '>${item.price}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          )
        }
      </div>
    </div>
  )
}

export default AllProducts