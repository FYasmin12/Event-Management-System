import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { apiRequest, assetUrl } from '../../api.js'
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
  const [servicesOpen,setServicesOpen]=useState(false)
  const [mobileOpen,setMobileOpen]=useState(false)
  const [mobileServicesOpen,setMobileServicesOpen]=useState(false)
  const [policyLinks,setPolicyLinks]=useState([])
  const location=useLocation()
  useEffect(()=>{let active=true;apiRequest('/site-settings').then((settings)=>{if(active)setPolicyLinks(settings.footer?.policyLinks||[])}).catch(()=>{});return()=>{active=false}},[])
  useEffect(()=>{setMobileOpen(false);setMobileServicesOpen(false);setServicesOpen(false)},[location.pathname])
  useEffect(()=>{function onKeyDown(event){if(event.key==='Escape'){setMobileOpen(false);setMobileServicesOpen(false);setServicesOpen(false)}};window.addEventListener('keydown',onKeyDown);return()=>window.removeEventListener('keydown',onKeyDown)},[])
  function close(){setServicesOpen(false);setMobileOpen(false);setMobileServicesOpen(false)}
  return <div className="adorn-site">
    <div className="adorn-ribbon"><span>✦</span> DHAKA’S LITTLE CELEBRATION STUDIO <span>✦</span> <span className="ribbon-note">MADE FOR YOUR KIND OF MAGIC</span></div>
    <header className={`adorn-header ${location.pathname === '/' ? 'home-header' : ''} ${location.pathname === '/about' ? 'about-header' : ''}`}>
      <div className={`adorn-navbar ${location.pathname === '/' ? 'home-navbar' : ''}`}>
        <button className={`adorn-mobile-menu-toggle ${mobileOpen?'is-open':''}`} type="button" aria-label={mobileOpen?'Close navigation menu':'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="adorn-mobile-menu" onClick={()=>setMobileOpen((open)=>!open)}>
          <span></span><span></span><span></span>
        </button>
        <nav className="adorn-nav adorn-nav-left" aria-label="Home, about and services"><NavLink to="/" end onClick={close} className="home-nav-link" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/></svg><span>Home</span></NavLink><NavLink to="/about" onClick={close}>About Us</NavLink><div className={`nav-services ${servicesOpen?'open':''}`} onMouseEnter={()=>setServicesOpen(true)} onMouseLeave={()=>setServicesOpen(false)}><button type="button" aria-expanded={servicesOpen} onClick={()=>setServicesOpen((open)=>!open)}>Services <span>⌄</span></button>{servicesOpen&&<ServicesMenu close={close}/>}</div></nav>
        <Wordmark/>
        <nav className="adorn-nav adorn-nav-right" aria-label="Gallery, vendors and booking"><NavLink to="/gallery" onClick={close}>Gallery</NavLink><NavLink to="/vendors" onClick={close}>Vendors</NavLink><Link to="/contact" className="booking-nav-link" onClick={close}>Booking</Link></nav>
      </div>
      <div className={`adorn-mobile-menu-panel ${mobileOpen?'is-open':''}`} id="adorn-mobile-menu" aria-label="Mobile navigation" aria-hidden={!mobileOpen}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/about" onClick={close}>About us</NavLink>
        <button className="mobile-services-toggle" type="button" aria-expanded={mobileServicesOpen} onClick={()=>setMobileServicesOpen((open)=>!open)}>Services <span>{mobileServicesOpen?'−':'+'}</span></button>
        {mobileServicesOpen&&<div className="mobile-services-list">{content.services.slice(0,12).map((service)=><Link key={service.id} to={`/services/${service.id}`} onClick={close}>{service.title}</Link>)}<Link to="/services" onClick={close}>All services →</Link></div>}
        <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
        <NavLink to="/vendors" onClick={close}>Vendors</NavLink>
        <Link to="/contact" onClick={close}>Booking</Link>
      </div>
    </header>
    <main><Outlet/></main>
    <footer className="adorn-footer"><div className="footer-main"><div className="footer-brand-column"><Wordmark dark/><p className="footer-script">Thoughtful details. Full hearts.</p><p className="footer-tagline">The best kind of day, made yours.</p></div><div className="footer-column"><span>COME ON IN</span><Link to="/services">What we do</Link><Link to="/gallery">Gallery</Link><Link to="/about">About us</Link><Link to="/vendors">Choose vendors</Link></div><div className="footer-column"><span>POLICIES</span>{policyLinks.map((policy)=><Link key={policy.id||policy.href} to={policy.href}>{policy.label}</Link>)}</div><div className="footer-column footer-contact-column"><span>SAY HELLO</span><address>{content.location || 'Dhaka, Bangladesh'}</address><a href={`mailto:${content.contactEmail}`}>{content.contactEmail}</a><a href={`tel:${content.contactPhone || '01923764782'}`}>{content.contactPhone || '01923764782'}</a><Link to="/contact">Plan a celebration ↗</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {content.brandName}</span></div></footer>
  </div>
}
