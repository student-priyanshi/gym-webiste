import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Trainers from './components/Trainers'
import Classes from './components/Classes'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' && (
        <>
          <Hero />
          <Features />
          <Classes />
          <Trainers />
          <Pricing />
          <Contact />
        </>
      )}
      {currentPage === 'about' && <div className="page-section">About Us Coming Soon</div>}
      {currentPage === 'classes' && <Classes />}
      {currentPage === 'trainers' && <Trainers />}
      {currentPage === 'pricing' && <Pricing />}
      {currentPage === 'contact' && <Contact />}
      <Footer />
    </div>
  )
}
