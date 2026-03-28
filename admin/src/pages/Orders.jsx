import { useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App';
import { toast } from 'react-toastify'
import { useEffect } from 'react';
import { assets } from '../assets/assets';
import NavBar from '../components/NavBar';
import { motion } from 'motion/react';

const Orders = ({ token, setToken }) => {

  const [orders, setOrders] = useState([]);

  const fetchingOrderData = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(backendUrl + '/api/order/viewInAdmin', {}, { headers: { token } });
      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const updateStatus = async (e, orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/update', {
        orderId,
        status: e.target.value,
      }, { headers: { token } });

      if (response.data.success) {
        await fetchingOrderData();
      }
    } catch (error) {
      console.log(error);
    }
  }

  const deleteOrder = async (orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/delete', {
        orderId
      }, { headers: { token } });

      if (response.data.success) {
        await fetchingOrderData();
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchingOrderData();
  }, [token]);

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
          All Orders
        </motion.p>

        {
          orders.map((order, index) => (
            <motion.div
              key={index}
              className='grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr_0.5fr] items-start py-4 px-3 mb-3 border text-xs text-gray-800'
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <img src={assets.parcel_icon} alt="" className='w-12 mb-2 lg:mb-0' />
              <div className='mb-2'>
                {
                  order.items.map((item, index) =>
                    <p key={index}>{item.name} x {item.quantity} {item.size}</p>
                  )
                }

                <p className='mt-2'>{order.address.firstName + ' ' + order.address.lastName}</p>
                <p>{order.address.street}</p>
                <p>{order.address.city},{order.address.state}, {order.address.country}, {order.address.zipCode}</p>
                <p>{order.address.phone}</p>
              </div>

              <div>
                <p className='mb-2'>Items: {order.items.length}</p>

                <div>
                  <p>Method: {order.paymentMethod}</p>
                  <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
                  <p>Date: {new Date(order.date).toLocaleDateString()}</p>
                </div>
              </div>

              <p className='my-2 lg:text-center'>${order.amount}</p>

              <select className='w-36 border py-1' onChange={(e) => updateStatus(e, order._id)} value={order.status}>
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>

              <button onClick={() => deleteOrder(order._id)} className='bg-red-600 hover:bg-red-500 w-20 text-white px-3 py-1.5 cursor-pointer mt-2 sm:mt-0'>Delete</button>
            </motion.div>
          )
          )
        }
      </div>
    </div>
  )
}

export default Orders