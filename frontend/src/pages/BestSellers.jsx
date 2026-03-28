import NavBar from '../components/Navbar/NavBar'
import BestSellersProducts from '../components/Bestseller/BestSellersProducts'
import Footer from '../components/Footer'
import NavBarSection from '../components/Navbar/NavBarSection'

const BestSellers = () => {
  return (
    <>

      <title>SWD-Best Seller Products</title>

      <link rel="icon" type="image/svg+xml" href="bestSellers_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className='overflow-hidden'>

        <hr />

        <BestSellersProducts />

        <Footer />
      </div>
    </>
  )
}

export default BestSellers