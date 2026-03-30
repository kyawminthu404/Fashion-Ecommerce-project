import { useContext, useEffect, useState } from 'react'
import Title from '../Title'
import ProductItem from '../ProductItem'
import { ShopContext } from '../../context/ShopContext'
import { motion } from 'motion/react'

const OurShop = () => {

  const { products } = useContext(ShopContext);
  const [OurShop, setOurShop] = useState([]);

  useEffect(() => {
    setOurShop(products.slice(10, 20));
  }, [products]);

  return (
    <div className='my-16 pb-10 px-[2vw] md:pl-[2vw]'>
      <motion.div
        className='text-[22px] md:text-[25px] mb-8'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Title text1={"Our"} text2={"Shop"} />
      </motion.div>

      <div className='px-0 md:pr-[0vw] md:max-h-[550px] grid grid-cols-2 sm:grid-cols-3 md:flex md:gap-0 gap-6 gap-x-2 gap-y-10 md:gap-y-0 md:gap-x-0 text-sm mt-3 md:overflow-x-auto md:scroll-smooth md:overflow-y-hidden'>
        {
          OurShop.map((product, index) =>
            <ProductItem key={index} id={product._id} name={product.name} image={product.image} price={product.price} />
          )
        }
      </div>
    </div>
  )
}

export default OurShop