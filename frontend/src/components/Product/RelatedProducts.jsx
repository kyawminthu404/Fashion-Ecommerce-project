import { useEffect, useState } from 'react'
import ProductItem from '../ProductItem';
import { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { motion } from 'motion/react';

const RelatedProducts = ({ productType, productBrand }) => {

  const { products } = useContext(ShopContext);
  const [relatingProducts, setRelatingProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice();

      productsCopy = productsCopy.filter(item => item.type === productType && item.brand === productBrand);

      setRelatingProducts(productsCopy.slice(0,6));
    }
  }, [products]);

  return (
    <div className='my-10 mb-16 px-[2vw] md:px-0'>
      <motion.p 
        className='px-[2vw] text-3xl font-semibold mb-10'
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        You Might Also Like
      </motion.p>

      <div className='px-0 md:pl-[2vw] md:pr-[0vw] md:max-h-[550px] grid grid-cols-2 sm:grid-cols-3 md:flex md:gap-0 gap-6 gap-y-8 gap-x-2 text-sm mt-3 md:overflow-x-auto md:scroll-smooth md:overflow-y-hidden'>
        {
          relatingProducts.map((product, index) =>
            <ProductItem key={index} id={product._id} name={product.name} image={product.image} price={product.price} />
          )
        }
      </div>
    </div>
  )
}

export default RelatedProducts