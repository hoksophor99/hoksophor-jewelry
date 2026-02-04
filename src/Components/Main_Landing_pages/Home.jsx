import React from 'react'
import Navbar from '../Navbar'
import Hero from '../Landing_pages/Hero'
import Popular from '../Landing_pages/Popular'
import About from '../Landing_pages/About'
import Trending from '../Landing_pages/Trending'
import Best_Collection from '../Landing_pages/Best_Collection'
import Feedback from '../Landing_pages/Feedback'
import Footer from '../Footer'


const Home = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <Popular/>
    <About/>
    <Trending/>
    <Best_Collection/>
    <Feedback/>
    <Footer/>
    </>
  )
}

export default Home
