import { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import CartAmount from '../components/Carts/CartAmount';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import ProductItem from '../components/ProductItem';
import NavBar from '../components/Navbar/NavBar';
import CartItem from '../components/Carts/CartItem';
import NavBarSection from '../components/Navbar/NavBarSection';
import { motion } from 'motion/react';

const Cart = () => {

  const { products, cartItemsData, navigate } = useContext(ShopContext);

  const [cartsData, setCartsData] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      setCartsData(cartItemsData);
    }
  }, [cartItemsData, products]);

  useEffect(() => {
    setRelatedProducts(products.slice(20, 30));
  }, [products]);

  return (
    <>

      <title>Your Cart Items</title>

      <link rel="icon" type="image/svg+xml" href="carts_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>
        <div className='px-[4vw] md:px-[5vw] lg:px-[7vw] py-[4vw] md:py-[8vw]'>
          <motion.div
            className='text-[20px] md:text-[25px]'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Title text1={'Your'} text2={'Bag'} />
          </motion.div>

          <div className='flex flex-col gap-3 md:flex-row pb-6 md:pb-20 md:pt-2'>
            {
              cartsData.length > 0
                ? <div>
                  {
                    cartsData.map((item, index) => {
                      const productData = products.find(product => product._id === item._id);

                      return (
                        <CartItem key={index} productData={productData} item={item} />
                      )
                    })
                  }
                </div>
                : <motion.div
                  className='w-full h-[40vh] mt-4'
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  There is no products in your bag.
                </motion.div>
            }
            <div className='w-full md:max-w-[400px]'>
              <CartAmount />
              <motion.div
                className='w-full cursor-pointer'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <button onClick={() => navigate('/place-order')} className='w-full rounded-full bg-black text-white px-8 py-3 uppercase font-semibold'>Process to checkout</button>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className='my-10 px-[5vw] md:px-[7vw] lg:px-[9vw] pb-[7vw]'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <p className='text-3xl font-semibold'>Favourites</p>
          <p className='text-lg text-gray-800 font-medium'>Want to view your favourites?<span className=' underline underline-offset-4'>Join Us</span> or <Link to={'/login'} className='underline underline-offset-4'>Sign In</Link></p>
        </motion.div>


        <div className='my-10 mb-16 px-[2vw] md:px-0 md:pl-[2vw]'>
          <motion.p
            className='text-3xl font-semibold mb-10'
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            You Might Also Like
          </motion.p>

          <div className='px-0  md:pr-[0vw] md:max-h-[550px] grid grid-cols-2 sm:grid-cols-3 md:flex md:gap-0 gap-6 gap-x-2 md:gap-x-0 text-sm mt-3 md:overflow-x-auto md:scroll-smooth md:overflow-y-hidden'>
            {
              relatedProducts.map((product, index) =>
                <ProductItem key={index} id={product._id} name={product.name} image={product.image} price={product.price} />
              )
            }
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Cart