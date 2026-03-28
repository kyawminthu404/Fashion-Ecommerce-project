import NavBar from '../components/Navbar/NavBar'
import Footer from '../components/Footer'
import ClothingProducts from '../components/Clothings/ClothingProducts'
import NavBarSection from '../components/Navbar/NavBarSection'

const Clothing = () => {

  return (
    <>

      <title>SWD-Clothings</title>

      <link rel="icon" type="image/svg+xml" href="clothings_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>

        <hr />

        <ClothingProducts />

        <Footer />
      </div>
    </>
  )
}

export default Clothing