import { useContext, useState } from 'react'
import NavBar from '../components/Navbar/NavBar'
import { assets } from '../assets/assets'
import Footer from '../components/Footer'
import Title from '../components/Title'
import CartAmount from '../components/Carts/CartAmount'
import NavBarSection from '../components/Navbar/NavBarSection'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { motion } from 'motion/react'

const PlaceOrder = () => {

  const { navigate, backendUrl, cartItemsData, setCartItemsData, token, products, getCartAmount, delivery_fee, fetchingOrderDatainUser } = useContext(ShopContext);

  const [method, setMethod] = useState('cod');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      const formData = new FormData();

      formData.append('firstName', firstName);
      formData.append('lastName', lastName);
      formData.append('email', email);
      formData.append('street', street);
      formData.append('city', city);
      formData.append('state', state);
      formData.append('zipCode', zipCode);
      formData.append('country', country);
      formData.append('phone', phone);

      const address = {
        firstName,
        lastName,
        email,
        street,
        city,
        state,
        zipCode,
        country,
        phone
      }

      let orderItems = [];

      cartItemsData.map(item => {
        const productDetails = structuredClone(products.find(product => product._id === item._id));
        if (productDetails) {
          productDetails.size = item.size;
          productDetails.quantity = item.quantity;
          orderItems.push(productDetails);
        }
      });

      const order = {
        items: orderItems,
        address,
        amount: getCartAmount() + delivery_fee
      }

      switch (method) {
        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/placeOrder', order, { headers: { token } });
          if (response.data.success) {
            toast.success(response.data.message);
            navigate('/orders');
            await fetchingOrderDatainUser();
            setCartItemsData([]);
          }
          break;
      }

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>

      <title>SWD-Checkout</title>

      <link rel="icon" type="image/svg+xml" href="checkout_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div  className=' overflow-hidden'>
        <form onSubmit={onSubmitHandler} className='px-[3vw] flex flex-col sm:flex-row justify-between gap-4 pt-5 pb-20 sm:pt-14 lg:pt-28 min-h-[80vh] border-t'>
          <motion.div
            className='flex flex-col gap-4 w-full sm:max-w-[480px]'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <div className='text-xl sm:text-2xl my-3'>
              <Title text1={'DELIVERY'} text2={'INFORMATIONS'} />
            </div>

            <div className=' flex gap-3'>
              <input onChange={(e) => setFirstName(e.target.value)} name="firstName" required value={firstName} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='First name' />
              <input onChange={(e) => setLastName(e.target.value)} name="lastName" required value={lastName} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='Last name' />
            </div>

            <input onChange={(e) => setEmail(e.target.value)} name="email" required value={email} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="email" placeholder='Email address' />

            <input onChange={(e) => setStreet(e.target.value)} name="street" required value={street} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='Street' />

            <div className=' flex gap-3'>
              <input onChange={(e) => setCity(e.target.value)} name="city" required value={city} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='City' />
              <input onChange={(e) => setState(e.target.value)} name="state" required value={state} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='State' />
            </div>

            <div className=' flex gap-3'>
              <input onChange={(e) => setZipCode(e.target.value)} name="zipCode" required value={zipCode} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="Number" placeholder='ZipCode' />
              <input onChange={(e) => setCountry(e.target.value)} name="country" required value={country} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="text" placeholder='Country' />
            </div>

            <input onChange={(e) => setPhone(e.target.value)} name="phone" required value={phone} className='border border-gray-300 rounded px-3.5 py-1.5 w-full' type="number" placeholder='Phone' />
          </motion.div>

          <div className='mt-8'>
            <div className=' mt-8 min-w-80'>
              <CartAmount />
            </div>

            <div className='mt-8'>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <Title text1={'PAYMENT'} text2={'METHOD'} />
              </motion.div>

              <motion.div
                className='flex flex-col gap-3 lg:flex-row mt-4'
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <div onClick={() => setMethod('stripe')} className=' flex gap-3 items-center border p-2 px-3 cursor-pointer'>
                  <p className={` min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-600' : ''}`}></p>
                  <img src={assets.stripe_logo} alt="" className=' h-5 mx-4' />
                </div>

                <div onClick={() => setMethod('razorpay')} className=' flex gap-3 items-center border p-2 px-3 cursor-pointer'>
                  <p className={` min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-600' : ''}`}></p>
                  <img src={assets.razorpay_logo} alt="" className=' h-5 mx-4' />
                </div>

                <div onClick={() => setMethod('cod')} className=' flex gap-3 items-center border p-2 px-3 cursor-pointer'>
                  <p className={` min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-600' : ''}`}></p>
                  <p className=' text-sm font-medium mx-4 text-gray-500'> CASH ON DELIVERY </p>
                </div>
              </motion.div>

              <motion.div
                className=' text-end w-full text-sm lg:text-base mt-8'
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <button type='submit' className='rounded-full w-full lg:w-[250px] font-semibold bg-black text-white px-16 py-3'> PLACE ORDER </button>
              </motion.div>

            </div>
          </div>
        </form>

        <Footer />

      </div>
    </>
  )
}

export default PlaceOrder