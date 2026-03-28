import NavBarSection from '../components/Navbar/NavBarSection'
import NavBar from '../components/Navbar/NavBar'
import AboutHero from '../components/About/AboutHero'
import AboutSection from '../components/About/AboutSection'
import OurPolicy from '../components/About/OurPolicy'
import NewLetterBox from '../components/NewLetterBox'
import Footer from '../components/Footer'
import Benefits from '../components/About/Benefits'
import AboutNike from '../components/About/AboutNike'

const Abouts = () => {
  return (
    <>

      <title>About SWD</title>

      <link rel="icon" type="image/svg+xml" href="abouts_icon.png" />

      <NavBarSection />
      
      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className='overflow-hidden'>
        <AboutHero />

        <AboutSection />

        <Benefits />

        <OurPolicy />

        <AboutNike />

        <NewLetterBox />

        <Footer />
      </div>
    </>
  )
}

export default Abouts