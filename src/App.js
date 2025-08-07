import React from 'react'

import About from './Pages/About';
import Home from './Pages/Home';
import Contact from './Pages/Contact';
import Testimonials from './Pages/Testimonials';
import Product from './Pages/Product';

import Header from './Components/Header';
import Footer from './Components/Footer';
import { HashRouter, Routes, Route , Link  } from 'react-router-dom';




function App() {
  return (
    <div>
     
    <HashRouter>
     <Header />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/product" element={<Product />} />
      </Routes>
          <Footer />
    </HashRouter>

    </div>

  )
}

export default App 
