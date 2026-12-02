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
    <header className={`adorn-header ${location.pathname === '/' ? 'home-header' : ''}`}>
      <div className={`adorn-navbar ${location.pathname === '/' ? 'home-navbar' : ''}`}>
        <nav className="adorn-nav adorn-nav-left" aria-label="About and services"><NavLink to="/about" onClick={close}>About Us</NavLink><div className={`nav-services ${menuOpen?'open':''}`} onMouseEnter={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}><button type="button" aria-expanded={menuOpen} onClick={()=>setMenuOpen((open)=>!open)}>Services <span>⌄</span></button>{menuOpen&&<ServicesMenu close={close}/>}</div></nav>
        <Wordmark/>
        <nav className="adorn-nav adorn-nav-right" aria-label="Vendors and booking"><NavLink to="/vendors" onClick={close}>Vendors</NavLink><Link to="/contact" className="booking-nav-link" onClick={close}>Booking</Link></nav>
      </div>
    </header>
    {location.pathname!=='/'&&<div className="page-scroll-progress"/>}
    <main><Outlet/></main>
    <footer className="adorn-footer"><div className="footer-main"><div><Wordmark dark/><p>Thoughtful details. Full hearts.<br/>The best kind of day.</p></div><div className="footer-column"><span>COME ON IN</span><Link to="/services">What we do</Link><Link to="/gallery">Gallery</Link><Link to="/about">About us</Link><Link to="/vendors">Choose vendors</Link></div><div className="footer-column"><span>SAY HELLO</span><p>{content.location}</p>{content.contactPhone&&<a href={`tel:${content.contactPhone}`}>{content.contactPhone}</a>}<a href={`mailto:${content.contactEmail}`}>{content.contactEmail}</a><Link to="/contact">Plan a celebration ↗</Link></div><div className="footer-sticker">GOOD<br/>THINGS<br/><em>HAPPEN</em><b>✿</b></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {content.brandName}</span><span>MADE WITH A LITTLE EXTRA LOVE IN DHAKA</span><Link to="/admin">STUDIO LOGIN ↗</Link></div></footer>
  </div>
}
