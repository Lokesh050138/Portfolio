import React from 'react'
// import Hero_Section from './Components/Hero_Section/Hero_Section'
import Nav_section from './Components/Nav_Section/NavBar'
// import Hero_Section1 from './Components/Hero_Section/Hero_Section1'
// import Hero from './Components/Hero_Section/Hero'
import Ballpit from './Components/Hero_Section/Ballpit'
import MagicBento from './Components/Projects_Section/MagicBento'
import Footer from './Components/Footer_Section/Footer'
import About from './Components/About_Section/About'
import Contact_Section from './Components/Contact_Section/Login_form'

const App = () => {
  return (
    <div className='scroll-smooth'>
      <Nav_section />
      <Ballpit
        followCursor={false}/>
      <About />
      <MagicBento />
      {/* <Hero /> */}
      {/* <Hero_Section1 /> */}
      {/* <Hero_Section /> */}
      <Contact_Section />
      <Footer />
    </div>
  )
}

export default App
