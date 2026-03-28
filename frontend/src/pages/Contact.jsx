import NavBarSection from '../components/Navbar/NavBarSection'
import NavBar from '../components/Navbar/NavBar'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewLetterBox from '../components/NewLetterBox'
import Footer from '../components/Footer'
import OurContact from '../components/Contact/OurContact'
import { motion } from 'motion/react'

const Contact = () => {
  return (
    <>
      <title>SWD-Contact</title>

      <link rel="icon" type="image/svg+xml" href="contact_icon.png" />

      <NavBarSection />
      
      <div className="sticky top-0 w-full z-10">
        <NavBar />
      </div>

      <div className=' overflow-hidden'>
        <div className='pt-10 pb-20 px-[7vw]'>
          <motion.div
            className=' text-2xl'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Title text1={'CONTACT'} text2={'US'} />
          </motion.div>

          <hr className='my-5' />

          <OurContact />
        </div>

        <NewLetterBox />

        <Footer />
      </div>
    </>
  )
}

export default Contact