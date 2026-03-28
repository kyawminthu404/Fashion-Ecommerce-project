import React, { useContext } from 'react'
import { ShopContext } from '../../context/ShopContext';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';

const NavBarSection = () => {

  const { navigate, token, logoutUser } = useContext(ShopContext);

  return (
    <div className="bg-slate-50 py-1 hidden lg:flex lg:justify-between lg:items-center px-[2vw] sm:px-[3vw]">
      <div className="flex items-center gap-8">
        <img src={assets.airJordan} alt="" className="w-6 md:w-8" />
        <img src={assets.nike} alt="" className="w-6 md:w-8" />
      </div>

      <div className="flex items-center gap-2 text-xs md:text-sm font-bold cursor-pointer">        

        <Link to={token ? '/orders' : ''} className="px-2 pr-3 border-r border-r-black text-center hover:text-gray-500">
          Orders
        </Link>

        <Link to={token ? '' : '/sign-up'} className="px-2 pr-3 border-r border-r-black text-center hover:text-gray-500">
          {token ? 'Joined Us' : 'Join Us'}
        </Link>

        {
          token
            ? <p onClick={logoutUser} className="px-2 pr-3 border-r border-r-black text-center hover:text-gray-500">
              Logout
            </p>
            : <p onClick={() => navigate('/login')} className="px-2 pr-3 border-r border-r-black text-center hover:text-gray-500">
              Sign In
            </p>
        }
      </div>
    </div>
  )
}

export default NavBarSection