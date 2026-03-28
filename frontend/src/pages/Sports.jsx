import NavBar from '../components/Navbar/NavBar'
import SportShoes from '../components/Sports/SportShoes'
import Footer from '../components/Footer'
import NavBarSection from '../components/Navbar/NavBarSection'

const Sports = () => {
  return (
    <>

      <title>SWD-Sport Shoes</title>

      <link rel="icon" type="image/svg+xml" href="shoes_icon.png" />

      <NavBarSection />

      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className='overflow-hidden'>

        <hr />

        <SportShoes />

        <Footer />
      </div>
    </>
  )
}

export default Sports