import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../api.js'
import HeroPhotoCard from '../components/home/HeroPhotoCard.jsx'
import KindWordsSection from '../components/home/KindWordsSection.jsx'
import { useEventSite } from '../context/EventSiteProvider.jsx'
import { galleryPageImages } from '../data/eventData.js'

function GalleryImageCycle({ photos, startAt }) {
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setFrame((value) => value + 1), 4800)
    return () => window.clearInterval(timer)
  }, [])
  const photo = photos[(startAt + frame) % photos.length]
  return <img key={`${startAt}-${frame}`} src={assetUrl(photo)} alt={`Adorn Events celebration ${startAt + 1}`} loading="lazy"/>
}

export default function HomePage() {
  const { content } = useEventSite()
  const services = content.services || []
  const heroCards = content.heroCards || []
  const fallbackImage = assetUrl(content.galleryImages?.[0] || '')
  return <>
    <section className="adorn-hero adorn-hero-gallery" style={content.heroImage ? { '--hero-photo': `url("${assetUrl(content.heroImage)}")` } : {}}>
      <div className="hero-colour-wash"/>
      <div className="hero-photo-rail" aria-label="A rotating look at our celebrations">{heroCards.slice(0,5).map((card,index)=><HeroPhotoCard key={`${card.label}-${index}`} card={card} index={index} fallbackImage={fallbackImage}/>)}</div>
    </section>

    <section id="the-good-stuff" className="welcome-section"><div className="welcome-photo-stack" aria-label="A celebration styled by Adorn Events"><img className="welcome-photo-main" src={assetUrl(content.introImage)} alt="An elegant celebration table" onError={(event)=>{event.currentTarget.onerror=null;if(fallbackImage)event.currentTarget.src=fallbackImage}}/><img className="welcome-photo-detail" src={assetUrl(content.galleryImages?.[0] || content.aboutImage)} alt="A detail from an Adorn Events celebration" onError={(event)=>{event.currentTarget.onerror=null;if(fallbackImage)event.currentTarget.src=fallbackImage}}/></div><div className="welcome-copy"><span className="eyebrow">A GOOD DAY STARTS WITH A LITTLE DREAM</span><h2>{content.introTitle}</h2><p>{content.introText}</p><Link to="/about" className="underlined-link">Meet the team <b>↗</b></Link></div></section>

    <section className="services-home-section"><div className="section-topline"><span className="eyebrow">ALL THE REASONS TO GET TOGETHER</span><Link to="/services" className="underlined-link">Browse all services <b>↗</b></Link></div><div className="home-heading-row"><h2>What are we<br/><em>celebrating?</em></h2><p>From the “I do” to the “just because”,<br/>we make each one feel like yours.</p></div><div className="home-service-grid">{services.slice(0,6).map((service,index)=><Link to={`/services/${service.id}`} key={service.id} className={`home-service-card card-tone-${index%6}`} style={{'--card-color':service.color||'#D9B3B7'}}>{service.image&&<img className="home-service-image" src={assetUrl(service.image)} alt="" onError={(event)=>{event.currentTarget.onerror=null;if(fallbackImage)event.currentTarget.src=fallbackImage}}/>}<span className="home-service-icon">{service.icon}</span><span className="home-service-number">0{index+1}</span><div><small>{service.subtitle}</small><h3>{service.title}</h3><span className="service-card-arrow">↗</span></div></Link>)}</div></section>

    <section className="home-gallery-section"><div className="home-gallery-heading"><div><span className="eyebrow">GATHERINGS, FULL OF FEELING</span><h2>Good days look <em>like this.</em></h2></div><Link to="/gallery" className="underlined-link">Explore the gallery <b>↗</b></Link></div><div className="home-gallery-grid">{(content.galleryImages||[]).slice(0,5).map((photo,index)=><Link to="/gallery" className={`home-gallery-photo home-gallery-photo-${index+1}`} key={`${photo}-${index}`}><GalleryImageCycle photos={[...new Set([...(content.galleryImages||[]),...galleryPageImages])]} startAt={index*2}/></Link>)}</div></section>

    <KindWordsSection/>
  </>
}
