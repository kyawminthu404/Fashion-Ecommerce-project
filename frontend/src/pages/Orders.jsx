import { useContext } from 'react'
import NavBarSection from '../components/Navbar/NavBarSection'
import NavBar from '../components/Navbar/NavBar'
import Footer from '../components/Footer'
import Title from '../components/Title'
import { motion } from 'motion/react'
import OrderDetails from '../components/Orders/OrderDetails'
import { ShopContext } from '../context/ShopContext'

const Orders = () => {

  const { orders } = useContext(ShopContext);

  return (
    <>

      <title>Your Orders</title>

      <link rel="icon" type="image/svg+xml" href="orders_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>
        <div className='px-[2vw] sm:px-[3vw] my-10 md:my-12'>
          <motion.div
            className='text-xl md:text-3xl mb-4'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Title text1={"MY"} text2={"ORDERS"} />
          </motion.div>


          <motion.div
            className='flex flex-col gap-10'
          >
            {
              orders.length > 0
                ? <div>
                  {
                    orders.map((order, index) =>
                      <OrderDetails key={index} order={order} />
                    )
                  }
                </div>
                : <motion.div
                  className='w-full h-[30vh] mt-4'
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  There is no orders in your orders page.
                </motion.div>
            }
          </motion.div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Orders