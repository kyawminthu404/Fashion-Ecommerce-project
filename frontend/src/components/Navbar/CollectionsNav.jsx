import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom"
import { assets } from "../../assets/assets"
import { useContext, useState } from "react"
import { ShopContext } from "../../context/ShopContext"
import NavBarSection from "./NavBarSection"

const CollectionsNav = () => {

  const { visible, setVisible, getCartQuantity, logoutUser, token } = useContext(ShopContext);

  const [searchParams] = useSearchParams();
  const searchText = searchParams.get('search');

  const [search, setSearch] = useState(searchText || '');
  const navigate = useNavigate();

  const searchButton = () => {
    navigate(`/shop?search=${search}`);
  }

  return (
    <div>
      <div className="bg-white flex justify-between items-center text-sm px-[1.5vw] sm:px-[2.5vw]">
        <Link to={'/'}>
          <img src={assets.logo} className="w-[5.5rem] sm:w-24 md:w-28" />
        </Link>

        <div className="hidden lg:w-[450px] font-semibold ml-[11rem] lg:flex lg:items-center lg:gap-10">
          <NavLink to={'/'}>
            <p className="text-lg hover:text-gray-500">Home</p>
          </NavLink>

          <NavLink to={'/collections'}>
            <p className="text-lg hover:text-gray-500">Collections</p>
          </NavLink>

          <NavLink to={'/abouts'}>
            <p className="text-lg hover:text-gray-500">Abouts</p>
          </NavLink>

          <NavLink to={'/contact'}>
            <p className="text-lg hover:text-gray-500">Contact Us</p>
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative text-black">
            <input onChange={(e) => {
              setSearch(e.target.value.toLocaleLowerCase())
              if (location.pathname.includes('shop')) {
                navigate(`/shop?search=${search}`);
              }
            }
            } value={search} type="text" placeholder="Search" className="w-48 px-3 py-1.5 md:py-2 rounded-full outline-none bg-gray-100" />
            <button onClick={searchButton}>
              <img src={assets.search_icon} className="absolute top-[6px] md:top-[8px] right-[10px] w-5" />
            </button>
          </div>

          <Link to={token ? '/cart' : ''} className="relative">
            <img src={assets.cart_icon} className="w-5 cursor-pointer" />
            <p className="absolute bg-black text-white shadow-sm border border-black text-[11px] shadow-black flex justify-center items-center rounded-full w-4 h-4 bottom-[-3px] right-[-5px] font-semibold">{getCartQuantity()}</p>
          </Link>

          <img onClick={() => setVisible(true)} src={assets.menu_icon} alt="" className="w-6 lg:hidden cursor-pointer" />
        </div>
      </div>

      <div className="bg-slate-50 border-b border-slate-200 font-bold shadow-sm shadow-slate-200 px-2 py-2 flex justify-center items-center">
        <div className="text-center">
          <p className="text-base md:text-xl">Shop All New Arrivals </p>
          <Link to={'/shop'} className="cursor-pointer">
            <span className="underline underline-offset-2 text-sm">Shop</span>
          </Link>
        </div>
      </div>

      <div className={`${visible ? 'w-[66%]' : 'w-0'} absolute top-0 bottom-0 right-0 transition-all bg-white overflow-auto pb-20 h-screen z-20`}>
        <div className="py-4 flex flex-col">
          <div className="flex justify-end cursor-pointer pr-2 pb-[1.1rem]">
            <img onClick={() => setVisible(false)} src={assets.cross_icon} alt="" className="w-6" />
          </div>

          <hr />

          <div className="flex flex-col gap-4 text-[23px] pl-10 px-4 py-20 font-bold">
            <NavLink to={'/'} className="flex justify-between items-center cursor-pointer">
              <p className="hover:text-gray-500" >Home</p>
              <img src={assets.dropdown_icon} alt="" className="h-5" />
            </NavLink>

            <NavLink to={'/collections'} className="flex justify-between items-center cursor-pointer">
              <p className="hover:text-gray-500" >Collections</p>
              <img src={assets.dropdown_icon} alt="" className="h-5" />
            </NavLink>

            <NavLink to={'/abouts'} className="flex justify-between items-center cursor-pointer">
              <p className="hover:text-gray-500" >About</p>
              <img src={assets.dropdown_icon} alt="" className="h-5" />
            </NavLink>

            <NavLink to={'/bestSellers'} className="flex justify-between items-center cursor-pointer">
              <p className="hover:text-gray-500" >BestSellers</p>
              <img src={assets.dropdown_icon} alt="" className="h-5" />
            </NavLink>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 bg-slate-100 pl-4 py-2 font-semibold text-lg">
              <img src={assets.airJordan} alt="" className="w-10" />
              <p>Jordan</p>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 pl-4 py-2 font-semibold text-lg">
              <img src={assets.nike} alt="" className="w-10" />
              <p>Nike</p>
            </div>
          </div>

          <div className="px-8 mt-10 py-10">
            <p className="text-[1.5rem] tracking-normal text-gray-500 leading-7 font-medium">Become a Nike Member for the best products, inspiration and stories in <span className="text-black"> Learn more</span></p>

            <div className="flex items-center gap-2 mt-6">
              <button onClick={() => token ? '' : navigate('/sign-up')} className="bg-black text-white px-2 py-2 w-full rounded-full">{token ? 'Joined Us' : 'Join Us'}</button>
              {
                token
                  ? <button onClick={logoutUser} className="border border-black px-2 py-2 w-full rounded-full">Logout</button>
                  : <button onClick={() => {
                    navigate('/login');
                  }} className="border border-black px-2 py-2 w-full rounded-full">Sign In</button>

              }
            </div>
          </div>

          <div className="flex flex-col gap-4 px-10 py-20 font-semibold">
            <div className="flex items-center gap-3">
              <img src={assets.helpIcon} alt="" className="w-6" />
              <p>Help</p>
            </div>

            <NavLink to={'/cart'} className="flex items-center gap-3 hover:text-gray-500">
              <img src={assets.cart_icon} alt="" className="w-6" />
              <p>Cart</p>
            </NavLink>

            <NavLink to={'/orders'} className="flex items-center gap-3 hover:text-gray-500">
              <img src={assets.orderIcon} alt="" className="w-6" />
              <p>Orders</p>
            </NavLink>

            <div className="flex items-center gap-3">
              <img src={assets.storeIcon} alt="" className="w-6" />
              <p>Find a Store</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollectionsNav