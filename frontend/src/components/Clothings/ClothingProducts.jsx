import { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { motion } from 'motion/react';

const ClothingProducts = () => {

  const { products, showSubCategory, setShowSubCategory, setShowCategory, showCategory } = useContext(ShopContext);

  const [clothingsProducts, setClothingsProducts] = useState([]);
  const [filterProducts, setfilterProducts] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [category, setCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(b => b.filter(item => item !== e.target.value));
    } else {
      setSubCategory(b => [...b, e.target.value]);
    }
  }

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(c => c.filter(item => item !== e.target.value));
    } else {
      setCategory(c => [...c, e.target.value]);
    }
  }

  const applyProducts = () => {
    let productsCopy = clothingsProducts.slice();

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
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
    if (products.length > 0) {
      let tempData = [];

      products.map(item => {
        if (item.type === 'Clothings') {
          return tempData.push(item);
        }
      });

      setClothingsProducts(tempData);
    }
  }, [products]);

  useEffect(() => {
    applyProducts();
  }, [clothingsProducts, subCategory, category])

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  return (
    <div className='px-[1.5vw] sm:px-[2.5vw] md:px-[3vw] mb-20'>
      <div className='flex justify-between items-center my-6 font-semibold'>
        <motion.p
          className='text-[16px] md:text-2xl'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          Clothings ({clothingsProducts.length} Products)
        </motion.p>
        <motion.select
          onChange={(e) => setSortType(e.target.value)}
          className='border border-gray-500 px-2 text-sm md:px-3 md:text-base py-1 md:py-2 cursor-pointer outline-none'
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          <option value="relavent"> Sort by: Relavent </option>
          <option value="low-high"> Sort by: Low to High </option>
          <option value="high-low"> Sort by: High to Low </option>
        </motion.select>
      </div>

      <div className='flex flex-col gap-2 md:flex-row md:gap-12 overflow-x-hidden'>

        <motion.div
          className='md:min-h-60 font-semibold'
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          <p className='cursor-pointer text-base md:text-2xl mb-2 px-2 md:px-0'>All Filters</p>
          <hr />

          <div className='mt-4 md:min-w-60'>
            <div className='my-4'>
              <p onClick={() => setShowCategory(!showCategory)} className='text-base md:text-xl cursor-pointer hover:text-gray-700 mb-2 px-2 md:px-0 flex justify-between items-center gap-2'> Gender Categoies <img src={assets.dropdown_icon} className={`${showCategory ? 'rotate-90' : ''} h-4 mt-0.5`} /></p>

              <div className={`${showCategory ? 'block' : 'hidden'} mt-4 px-2 md:px-0`}>
                <div className='flex flex-col gap-3 text-sm md:text-base uppercase font-semibold'>
                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.menIcon} className='h-6 md:mt-1' />
                    <label htmlFor="men" className=' mt-1'>Men</label>
                    <input id='men' onChange={toggleCategory} type="checkbox" className='w-4' value={'Men'} />
                  </p>

                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.womenIcon} className='h-6 md:mt-1' />
                    <label htmlFor="women" className=' mt-1'>Women</label>
                    <input id='women' onChange={toggleCategory} type="checkbox" className='w-4' value={'Women'} />
                  </p>

                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.kidsIcon} className='h-6 md:mt-1' />
                    <label htmlFor="kids" className=' mt-1'>Kids</label>
                    <input id='kids' onChange={toggleCategory} type="checkbox" className='w-4' value={'Kids'} />
                  </p>
                </div>
              </div>
            </div>

            <hr />
            <div className='my-4'>
              <p onClick={() => setShowSubCategory(!showSubCategory)} className='text-base md:text-xl cursor-pointer hover:text-gray-700 mb-2 px-2 md:px-0 flex justify-between items-center gap-2'>Sub Categoies <img src={assets.dropdown_icon} className={`${showSubCategory ? 'rotate-90' : ''} h-4 mt-0.5`} /></p>

              <div className={`${showSubCategory ? 'block' : 'hidden'} mt-4 px-2 md:px-0`}>
                <div className='flex flex-col gap-3.5 text-sm md:text-base uppercase font-semibold'>
                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.topwear} className='h-6' />
                    <label htmlFor="topwear" className='mt-0.5'>Topwear</label>
                    <input id='topwear' onChange={toggleSubCategory} type="checkbox" className='w-4' value={'Topwear'} />
                  </p>

                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.bottomwear} className='h-6' />
                    <label htmlFor="bottomwear" className='mt-0.5'>Bottomwear</label>
                    <input id='bottomwear' onChange={toggleSubCategory} type="checkbox" className='w-4' value={'Bottomwear'} />
                  </p>

                  <p className='w-[650px] md:w-full grid grid-cols-[0.15fr_1fr_1.1fr] md:grid-cols-[0.2fr_1.5fr_0.1fr] md:gap-2 cursor-pointer'>
                    <img src={assets.winterwear} className='h-6' />
                    <label htmlFor="winterwear" className='mt-0.5'>Winterwear</label>
                    <input id='winterwear' onChange={toggleSubCategory} type="checkbox" className='w-4' value={'Winterwear'} />
                  </p>
                </div>
              </div>
            </div>
            <hr />
          </div>
        </motion.div>

        <div className='mt-4 md:mt-0 grid grid-cols-2 md:grid-cols-3 gap-6 gap-y-10 gap-x-2 md:gap-x-6 overflow-hidden'>
          {
            filterProducts.map((item, index) =>
              <Link key={index} to={`/product/${item._id}`} className='md:min-w-[450px]'>
                <motion.div
                  className='cursor-pointer'
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <div>
                    <img src={item.image[0]} className='w-full md:w-[320px] mb-3' />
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
    </div>
  )
}

export default ClothingProducts