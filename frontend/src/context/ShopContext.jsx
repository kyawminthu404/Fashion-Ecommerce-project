import { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

  const currency = '$'
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URI;

  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');

  const [products, setProducts] = useState([]);
  const [visible, setVisible] = useState(false);
  const [cartItemsData, setCartItemsData] = useState([]);
  const [orders, setOrders] = useState([]); 

  const [showBrands, setShowBrands] = useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const [showSubCategory, setShowSubCategory] = useState();

  const [currentState, setCurrentState] = useState('login');

  const navigate = useNavigate();

  const fetchingProducts = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list');
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const fetchingCartItems = async () => {
    try {
      if (token) {
        const response = await axios.post(backendUrl + '/api/cart/view', {}, { headers: { token } });
        if (response.data.success) {
          setCartItemsData(response.data.cartItems);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  const addToCart = async (productId, size) => {
    if (!size) {
      toast.error("Select Product Size");
      return;
    }

    try {
      if (token) {
        const response = await axios.post(backendUrl + '/api/cart/create',
          {
            productId,
            size
          }, { headers: { token } });

        if (response.data.success) {
          toast.success(response.data.message);
          await fetchingCartItems();
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  const getCartAmount = () => {
    let totalAmount = 0;

    cartItemsData.map(item => {
      try {
        const productData = products.find(product => product._id === item._id);

        if (productData) {
          totalAmount += productData.price * item.quantity;
        }
      } catch (error) {
        return {
          error: error.message
        }
      }
    });
    return totalAmount;
  }

  const getCartQuantity = () => {

    let cartQuantity = 0;

    if (token) {
      cartItemsData.map(item => {
        cartQuantity += item.quantity;
      })
    }

    return cartQuantity;
  }

  const updateCartQuantity = async (productId, size, quantity) => {
    try {
      if (token) {
        const response = await axios.post(backendUrl + '/api/cart/update', {
          productId,
          size,
          quantity
        }, { headers: { token } });

        if (response.data.success) {
          toast.success(response.data.message);
          await fetchingCartItems();
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  const removeCartItem = async (productId, size, quantity) => {
    try {
      if (token) {
        const response = await axios.post(backendUrl + '/api/cart/delete', {
          productId,
          size,
          quantity
        }, { headers: { token } });

        if (response.data.success) {
          toast.success(response.data.message);
          await fetchingCartItems();
        } else {
          toast.error(response.data.message);
        }

      }
    } catch (error) {
      console.log(error);
    }
  }

  const logoutUser = () => {
    navigate('/');
    localStorage.removeItem('token');
    setCartItemsData([]);
    setToken('');
    toast.success('Logout Successfully');
  }

  const fetchingOrderDatainUser = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(backendUrl + '/api/order/view', {}, { headers: { token } });
      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const cancelOrder = async (orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/cancel', { orderId }, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchingOrderDatainUser();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchingOrderDatainUser();
  }, [token]);

  useEffect(() => {
    fetchingProducts();
  }, []);

  useEffect(() => {
    fetchingCartItems();
  }, [token, cartItemsData]);

  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  const value = {
    backendUrl,
    products,
    setProducts,
    visible,
    setVisible,
    cartItemsData,
    getCartAmount,
    getCartQuantity,
    currency,
    delivery_fee,
    navigate,
    showBrands,
    setShowBrands,
    showCategory,
    setShowCategory,
    showSubCategory,
    setShowSubCategory,
    addToCart,
    updateCartQuantity,
    removeCartItem,
    currentState,
    setCurrentState,
    token,
    setToken,
    logoutUser,
    orders,
    fetchingOrderDatainUser,
    cancelOrder
  }

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider