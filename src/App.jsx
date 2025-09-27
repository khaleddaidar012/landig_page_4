import './App.css'
import React from 'react'
import Home from './assets/components/Home'
import About from './assets/components/About'
import Testimonial from './assets/components/Testimonial'
import Footer from './assets/components/Footer'
import Work from './assets/components/Work'
import Contact from './assets/components/Contact'



/*import NavBar from "./components/NavBar"
import Footer from "./components/Footer"*/

function App() {


  return (
    <>
    <div className="App">
      <Home />
      <About />
      <Work />
      <Testimonial />
      <Contact />
      <Footer />

    
    </div>

    </>
  )
}

export default App
