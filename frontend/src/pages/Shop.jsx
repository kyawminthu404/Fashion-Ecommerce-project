import NavBar from '../components/Navbar/NavBar'
import AllProducts from '../components/Shop/AllProducts'
import Footer from '../components/Footer'
import { useSearchParams } from 'react-router-dom'
import NavBarSection from '../components/Navbar/NavBarSection'

const Shop = () => {

  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  return (
    <>
      <title>SWD-Shop</title>

      <link rel="icon" type="image/svg+xml" href="shop_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>
        <hr />

        <AllProducts search={search} />

        <Footer />
      </div>
    </>
  )
}

export default Shop