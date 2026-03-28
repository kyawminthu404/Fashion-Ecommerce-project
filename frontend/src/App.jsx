import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Collections from "./pages/Collections"
import Cart from "./pages/Cart"
import Product from "./pages/Product"
import Orders from "./pages/Orders"
import Shop from "./pages/Shop"
import { useContext } from "react"
import { ShopContext } from "./context/ShopContext"
import Shoes from "./pages/Shoes"
import Clothing from "./pages/Clothing"
import Sports from "./pages/Sports"
import BestSellers from "./pages/BestSellers"
import Abouts from "./pages/Abouts"
import PlaceOrder from "./pages/PlaceOrder"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import {ToastContainer} from 'react-toastify'
import Contact from "./pages/Contact"
import RestPassword from "./pages/RestPassword"

const App = () => {

  const { visible } = useContext(ShopContext);

  return (
    <>
      <div className={`h-screen overflow-auto ${visible ? 'scrollbar-hide' : ''}`}>
        <div>
          <ToastContainer/>

          <hr />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/abouts" element={<Abouts/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/shop" element={<Shop/>}/>
            <Route path="/shoes" element={<Shoes/>}/>
            <Route path="/clothing" element={<Clothing/>}/>
            <Route path="/sports" element={<Sports/>}/>
            <Route path="/bestSellers" element={<BestSellers/>}/>
            <Route path="/cart" element={<Cart />} />
            <Route path="/product/:productId" element={<Product />} />
            <Route path="/place-order" element={<PlaceOrder/>}/>
            <Route path="/orders" element={<Orders />} />
            <Route path="/sign-up" element={<SignUp/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/restpassword" element={<RestPassword/>}/>
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App