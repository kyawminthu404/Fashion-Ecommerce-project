import React from 'react'
import CollectionsNav from '../components/Navbar/CollectionsNav'
import { assets } from '../assets/assets'
import Trending from '../components/Collections/Trending'
import Footer from '../components/Footer'
import { Link, NavLink } from 'react-router-dom'
import CollectionsShopIcon from '../components/Collections/CollectionsShopIcon'
import NavBarSection from '../components/Navbar/NavBarSection'
import { motion } from 'motion/react'

const Collections = () => {
  return (
    <>

      <title>SWD-Collections</title>

      <link rel="icon" type="image/svg+xml" href="collection_icon.png" className=' w-[200px] ' />

      <NavBarSection />

      <CollectionsNav />

      <div className="sticky top-0 w-full z-10">
        <motion.div
          className="px-10 py-6 bg-white flex items-center gap-8 md:grid md:grid-cols-[1fr_10fr_0.8fr]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <img src={assets.nike} className="w-12 md:w-16" />

          <div className="w-full sm:w-[500px] font-semibold md:w-full flex justify-between sm:justify-center md:justify-center items-center gap-10 text-sm md:text-lg cursor-pointer">
            <NavLink to={'/shoes'}>
              <p className="hover:text-gray-500">Shoes</p>
            </NavLink>

            <NavLink to={'/clothing'}>
              <p className="hover:text-gray-500">Clothing</p>
            </NavLink>

            <NavLink to={'/sports'}>
              <p className="hover:text-gray-500">Sports</p>
            </NavLink>

            <NavLink className='lg:block hidden' to={'/bestSellers'}>
              <p className="hover:text-gray-500">Best Sellers</p>
            </NavLink>
          </div>
        </motion.div>
      </div>

      <div className=' overflow-hidden'>
        <div>
          <motion.div
            className='mb-8'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <img src={assets.gymPost} className='hidden md:flex' />
            <img src={assets.gymPostSS} className='flex md:hidden' />
          </motion.div>
          <Trending />
          <CollectionsShopIcon />
        </div>

        <Footer />
      </div>
    </>
  )
}

export default Collections