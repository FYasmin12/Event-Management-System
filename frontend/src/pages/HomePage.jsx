import { Link } from 'react-router-dom'
import { assetUrl } from '../api.js'
import HeroPhotoCard from '../components/home/HeroPhotoCard.jsx'
import KindWordsSection from '../components/home/KindWordsSection.jsx'
import { useEventSite } from '../context/EventSiteProvider.jsx'

export default function HomePage() {
  const { content } = useEventSite()
  const services = content.services || []
  const heroCards = content.heroCards || []
  return <>
    <section className="adorn-hero adorn-hero-gallery" style={content.heroImage ? { '--hero-photo': `url("${assetUrl(content.heroImage)}")` } : {}}>
      <div className="hero-colour-wash"/>
      <div className="hero-photo-rail" aria-label="A rotating look at our celebrations">{heroCards.slice(0,5).map((card,index)=><HeroPhotoCard key={`${card.label}-${index}`} card={card} index={index}/>)}</div>
    </section>

    <section id="the-good-stuff" className="welcome-section"><div className="welcome-poster welcome-photo" style={content.introImage ? { '--poster-image': `url("${assetUrl(content.introImage)}")` } : {}} aria-label="A celebration styled by Adorn Events"/><div className="welcome-copy"><span className="eyebrow">A GOOD DAY STARTS WITH A LITTLE DREAM</span><h2>{content.introTitle}</h2><p>{content.introText}</p><Link to="/about" className="underlined-link">Meet the team <b>↗</b></Link></div></section>

    <section className="services-home-section"><div className="section-topline"><span className="eyebrow">ALL THE REASONS TO GET TOGETHER</span><Link to="/services" className="underlined-link">Browse all services <b>↗</b></Link></div><div className="home-heading-row"><h2>What are we<br/><em>celebrating?</em></h2><p>From the “I do” to the “just because”,<br/>we make each one feel like yours.</p></div><div className="home-service-grid">{services.slice(0,6).map((service,index)=><Link to={`/services/${service.id}`} key={service.id} className={`home-service-card card-tone-${index%6}`} style={{'--card-color':service.color||'#D9B3B7'}}>{service.image&&<img className="home-service-image" src={assetUrl(service.image)} alt=""/>}<span className="home-service-icon">{service.icon}</span><span className="home-service-number">0{index+1}</span><div><small>{service.subtitle}</small><h3>{service.title}</h3><span className="service-card-arrow">↗</span></div></Link>)}</div></section>

    <KindWordsSection/>
  </>
}
