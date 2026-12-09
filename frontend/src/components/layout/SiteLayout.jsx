import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { assetUrl } from '../../api.js'
import { useEventSite } from '../../context/EventSiteProvider.jsx'

export function CrownMark({ className = '' }) {
  return <svg viewBox="0 0 46 30" aria-hidden="true" className={`crown-mark ${className}`}><path d="M5 22 3 8l10 8L23 3l10 13 10-8-2 14H5Z"/><path d="M7 26h32M8 22h30"/><circle cx="3" cy="6" r="2"/><circle cx="23" cy="2.5" r="2"/><circle cx="43" cy="6" r="2"/></svg>
}

function Wordmark({ dark = false }) {
  const { content } = useEventSite()
  return <Link to="/" className={`adorn-wordmark ${dark ? 'wordmark-dark' : ''}`} aria-label={`${content.brandName} home`}>
    {content.logoImage ? <img src={assetUrl(content.logoImage)} alt=""/> : <CrownMark/>}
    <span>{content.brandName}<small>CELEBRATIONS WITH HEART</small></span>
  </Link>
}

function ServicesMenu({ close }) {
  const { content } = useEventSite()
  return <div className="services-mega"><div className="mega-grid">{content.services.slice(0,12).map((service)=><Link to={`/services/${service.id}`} key={service.id} onClick={close}><span className="mega-icon" style={{'--service-color':service.color}}>{service.icon}</span><span><b>{service.title}</b><small>{service.subtitle}</small></span></Link>)}</div><Link className="mega-all" to="/services" onClick={close}>VIEW ALL SERVICES <span>→</span></Link></div>
}

export default function SiteLayout() {
  const { content } = useEventSite()
  const [menuOpen,setMenuOpen]=useState(false)
  const location=useLocation()
  function close(){setMenuOpen(false)}
  return <div className="adorn-site">
    <div className="adorn-ribbon"><span>✦</span> DHAKA’S LITTLE CELEBRATION STUDIO <span>✦</span> <span className="ribbon-note">MADE FOR YOUR KIND OF MAGIC</span></div>
    <header className={`adorn-header ${location.pathname === '/' ? 'home-header' : ''} ${location.pathname === '/about' ? 'about-header' : ''}`}>
      <div className={`adorn-navbar ${location.pathname === '/' ? 'home-navbar' : ''}`}>
        <nav className="adorn-nav adorn-nav-left" aria-label="Home, about and services"><NavLink to="/" end onClick={close} className="home-nav-link" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/></svg><span>Home</span></NavLink><NavLink to="/about" onClick={close}>About Us</NavLink><div className={`nav-services ${menuOpen?'open':''}`} onMouseEnter={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}><button type="button" aria-expanded={menuOpen} onClick={()=>setMenuOpen((open)=>!open)}>Services <span>⌄</span></button>{menuOpen&&<ServicesMenu close={close}/>}</div></nav>
        <Wordmark/>
        <nav className="adorn-nav adorn-nav-right" aria-label="Gallery, vendors and booking"><NavLink to="/gallery" onClick={close}>Gallery</NavLink><NavLink to="/vendors" onClick={close}>Vendors</NavLink><Link to="/contact" className="booking-nav-link" onClick={close}>Booking</Link></nav>
      </div>
    </header>
    {location.pathname!=='/'&&<div className="page-scroll-progress"/>}
    <main><Outlet/></main>
    <footer className="adorn-footer"><div className="footer-main"><div className="footer-brand-column"><Wordmark dark/><p className="footer-script">Thoughtful details. Full hearts.</p><p className="footer-tagline">The best kind of day, made yours.</p></div><div className="footer-column"><span>COME ON IN</span><Link to="/services">What we do</Link><Link to="/gallery">Gallery</Link><Link to="/about">About us</Link><Link to="/vendors">Choose vendors</Link></div><div className="footer-column"><span>POLICIES</span><Link to="/p/privacy">Privacy policy</Link><Link to="/p/terms">Terms & conditions</Link><Link to="/p/refund-return">Booking & cancellation</Link><Link to="/p/delivery">Vendor policy</Link></div><div className="footer-column footer-contact-column"><span>SAY HELLO</span><address>{content.location || 'Dhaka, Bangladesh'}</address><a href={`mailto:${content.contactEmail}`}>{content.contactEmail}</a>{content.contactPhone?<a href={`tel:${content.contactPhone}`}>{content.contactPhone}</a>:<span className="footer-detail-missing">Phone number not added yet</span>}<Link to="/contact">Plan a celebration ↗</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {content.brandName}</span><span>MADE WITH A LITTLE EXTRA LOVE IN DHAKA</span><Link to="/admin">STUDIO LOGIN ↗</Link></div></footer>
  </div>
}
