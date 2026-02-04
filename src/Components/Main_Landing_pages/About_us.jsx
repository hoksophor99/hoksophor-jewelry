import React from 'react'
import Navbar from '../Navbar'
import Video_pages from '../About_Landing_pages/Video_pages'
import Aboutus from '../About_Landing_pages/Aboutus'
import Misson from '../About_Landing_pages/Misson'
import TeamSection from '../About_Landing_pages/TeamSection'
import Footer from '../Footer'


const About_us = () => {
  return (
    <>
    <Navbar/>
    <Video_pages/>
    <Aboutus/>
    <Misson/>
    <TeamSection/>
    <Footer/>
    </>
  )
}

export default About_us
