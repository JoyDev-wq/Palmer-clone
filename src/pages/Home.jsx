import React from 'react'
import HeroSection from '../components/heroSection/HeroSection'
import Contact from '../components/contact/Contact'
import Navbar from '../components/navbar/Navbar'
import Works from '../components/works/Works'
import Services from '../components/services/Services'
import Personel from '../components/personel/Personel'
import Experiance from '../components/experiance/Experiance'
import Testimonial from '../components/testimonial/Testimonial'

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <HeroSection/>
      <Contact/>
      <Works/>
      <Services/>
      <Personel/>
      <Experiance/>
      <Testimonial/>
    </div>
  )
}

export default Home
