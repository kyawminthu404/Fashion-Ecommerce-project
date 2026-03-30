import { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import NavBar from '../components/Navbar/NavBar';
import Footer from '../components/Footer';
import RelatedProducts from '../components/Product/RelatedProducts';
import { ShopContext } from '../context/ShopContext';
import NavBarSection from '../components/Navbar/NavBarSection';
import { motion } from 'motion/react';

const Product = () => {

  const { addToCart, products } = useContext(ShopContext);
  const { productId } = useParams();

  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchingProductData = async () => {
    products.map(item => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.foto[0]);
        return null;
      }
    })
  }

  useEffect(() => {
    fetchingProductData();
  }, [productId, products]);

  return (
    <>

      <title>SWD-Sneakers</title>

      <link rel="icon" type="image/svg+xml" href="product_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />

        <div className="bg-slate-50 border-b border-slate-200 shadow-sm shadow-slate-200 px-2 py-2 flex justify-center items-center">
          <div className="text-center font-semibold">
            <p className="text-base md:text-xl">Shop All New Arrivals </p>
            <Link to={'/shop'} className="cursor-pointer">
              <span className="underline underline-offset-2 text-sm">Shop</span>
            </Link>
          </div>
        </div>
      </div>

      <div className='overflow-hidden'>
        {
          productData
            ? <div>
              <div className='flex flex-col md:flex-row gap-3 md:gap-10 px-[3vw] sm:px-[4vw] md:px-[6vw] py-[3vw] md:py-[4vw] mt-10 md:mt-0'>

                <div className='md:hidden flex flex-col'>
                  <p className='font-semibold text-xl'>{productData.name}</p>
                  <p className='font-medium text-base md:text-lg text-gray-500'>{productData.description}</p>
                  <div className='flex items-center gap-1'>
                    <img src={`/images/ratings/rating-${productData.ratings.stars * 10}.png`} className='h-4 ml-[-2px]' />
                    <p className='pl-0.5'>({productData.ratings.count})</p>
                  </div>
                  <p className='font-semibold text-lg my-3'>${productData.price}</p>
                </div>

                <motion.div
                  className='md:flex-1 flex flex-col md:flex-row-reverse gap-2'
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <div className='w-full md:w-[80%]'>
                    <img src={image} className='w-full h-auto' />
                  </div>

                  <div className='w-full md:w-[18.8%] flex md:flex-col justify-between overflow-hidden md:justify-normal gap-2'>
                    {
                      productData.foto.map((item, index) => (
                        <img onClick={() => setImage(item)} key={index} src={item} className='w-[25%] md:w-full cursor-pointer flex-shrink-0 md:mb-1' />
                      ))
                    }
                  </div>
                </motion.div>

                <motion.div
                  className='flex-1 pt-10 overflow-hidden md:overflow-y-auto'
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <div className='hidden md:flex flex-col'>
                    <p className='font-semibold text-xl'>{productData.name}</p>
                    <p className='font-medium text-lg text-gray-500'>{productData.description}</p>
                    <div className='flex items-center gap-1'>
                      <img src={`/images/ratings/rating-${productData.ratings.stars * 10}.png`} className='h-4 ml-[-2px]' />
                      <p className='pl-0.5'>({productData.ratings.count})</p>
                    </div>
                    <p className='font-semibold text-lg my-3'>${productData.price}</p>
                  </div>

                  <div className='flex flex-col gap-2 mb-6'>
                    <p className='font-semibold text-lg'>Select Size</p>
                    <div className='grid grid-cols-3 gap-y-2 gap-x-2 w-full md:w-[85%]'>
                      {
                        productData.sizes.map((item, index) =>
                          <button key={index} onClick={() => setSize(item)} className={`w-28 sm:w-32 md:w-40 border py-3 px-2 text-sm sm:text-base md:text-lg ${item === size ? 'border-orange-700' : ''}`}>{item}</button>
                        )
                      }
                    </div>
                  </div>

                  <button onClick={() => addToCart(productData._id, size)} className='mt-10 rounded-lg bg-black text-white font-semibold text-lg px-3 py-4 w-full sm:w-[440px] md:w-[490px] hover:bg-[#212121]'> Add To Bag </button>
                </motion.div>
              </div>

              <hr />

              <RelatedProducts productType={productData.type} productBrand={productData.brand} />
            </div>
            : <div className=' opacity-0'></div>
        }

        <Footer />
      </div>
    </>
  )
}

export default Product