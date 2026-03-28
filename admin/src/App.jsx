import { Route, Routes } from "react-router-dom"
import Add from "./pages/Add"
import List from "./pages/List"
import Orders from "./pages/Orders"
import NavBar from "./components/NavBar"
import SideBar from "./components/SideBar"
import { useEffect, useState } from "react"
import Login from "./components/Login"
import { toast, ToastContainer } from 'react-toastify';
import axios from "axios"

export const backendUrl = import.meta.env.VITE_BACKEND_URI;

function App() {

  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');
  const [list, setList] = useState([]);

  const fetchingProducts = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list');
      if (response.data.success) {
        setList(response.data.products);
      }else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  useEffect(() => {
    fetchingProducts();
  }, []);

  return (
    <>
      <ToastContainer/>
      {
        token === ''
          ? <Login setToken={setToken}/>
          : <div className="flex h-screen overflow-hidden">

            <SideBar />

            <Routes>
              <Route path="/" element={<Add token={token} setToken={setToken} fetchingProducts={fetchingProducts}/>} />
              <Route path="/list" element={<List token={token} setToken={setToken} list={list} fetchingProducts={fetchingProducts}/>} />
              <Route path="/orders" element={<Orders token={token} setToken={setToken}/>} />
            </Routes>

          </div>
      }
    </>
  )
}

export default App
