import { useState } from 'react'
import './Header.css'

export default function Header({ currentPage, setCurrentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'Classes', id: 'classes' },
    { label: 'Trainers', id: 'trainers' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Contact', id: 'contact' }
  ]

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-text">FitForce</span>
        </div>

        <nav className={`nav ${mobileMenuOpen ? 'active' : ''}`}>
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage(item.id)
                setMobileMenuOpen(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <button className="cta-button">Join Now</button>
      </div>
    </header>
  )
}
