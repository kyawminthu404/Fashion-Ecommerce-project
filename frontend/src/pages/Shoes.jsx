import NavBar from '../components/Navbar/NavBar'
import Sneakers from '../components/Shoes/Sneakers'
import Footer from '../components/Footer'
import NavBarSection from '../components/Navbar/NavBarSection'

const Shoes = () => {
  return (
    <>

      <title>SWD-Sneakers</title>

      <link rel="icon" type="image/svg+xml" href="shoes_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>

        <hr />

        <Sneakers />

        <Footer />
      </div>
    </>
  )
}

export default Shoes