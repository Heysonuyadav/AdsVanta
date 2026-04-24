import React from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'
import Stats from './pages/Stats'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Service from './pages/Service'
import WhatsappFloat from './pages/WhatsappFloat'
import { Routes, Route } from "react-router-dom"
import Careers from './Management/Careers'
import Admin from './pages/Admin'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={
        <>
          <Navbar />
          <Hero />
          <Stats />
          <Service />
          <Pricing />
          <Contact />
          <Footer />
          <WhatsappFloat />
        </>
      } />
      <Route path="/careers" element={
        <>
          <Navbar />
          <Careers />
          <Footer />
        </>
      } />
      <Route path="/admin" element={
        <>
          <Navbar />
          <Admin />
        </>
      } />
    </Routes>
  )
}

export default App