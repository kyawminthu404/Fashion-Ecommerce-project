import Hero from '../components/Home/Hero'
import LatestInfo from '../components/Home/LatestInfo'
import OutfitInfo from '../components/Home/OutfitInfo'
import Footer from '../components/Footer'
import NavBar from '../components/Navbar/NavBar'
import OurShop from '../components/Home/OurShop'
import NavBarSection from '../components/Navbar/NavBarSection'
import TextSection from '../components/Home/TextSection'

const Home = () => {

  return (
    <>

      <title>SWD-Fashion</title>

      <link rel="icon" type="image/svg+xml" href="home_icon.png" />

      <NavBarSection />
      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className='overflow-hidden'>
        <div>
          <TextSection />
          <Hero />
          <LatestInfo />
          <OutfitInfo />
          <OurShop />
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Home