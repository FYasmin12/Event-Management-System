import { Link } from 'react-router-dom'
import { assetUrl } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

export default function ServicesPage(){
  const {content}=useEventSite()
  const fallbackImage=assetUrl(content.galleryImages?.[0]||'')
  return <><section className="services-page-head" style={(content.servicesHeroImage||content.heroImage)?{'--page-hero-image':`url("${assetUrl(content.servicesHeroImage||content.heroImage)}")`}:{}}><div><span className="eyebrow">{content.servicesEyebrow||'A LITTLE SOMETHING FOR EVERY OCCASION'}</span><h1>{content.servicesTitle||'Our'} <em>{content.servicesHighlight||'Services'}</em></h1><p>{content.servicesText||'From intimate moments to full-scale celebrations, we bring thoughtful design and trusted people together. Explore the gatherings we love to make feel like yours.'}</p></div><span className="services-head-doodle">✿</span></section><section className="services-directory"><div className="service-directory-grid">{content.services.map((service,index)=><Link to={`/services/${service.id}`} aria-label={`Explore ${service.title}`} className={`service-directory-card service-tone-${index%6}`} key={service.id} style={{'--service-color':service.color||'#B6A3C8'}}><div className="service-card-image">{service.image?<img src={assetUrl(service.image)} alt="" onError={(event)=>{event.currentTarget.onerror=null;if(fallbackImage)event.currentTarget.src=fallbackImage}}/>:<div className="service-art-letter" aria-hidden="true">{service.icon}</div>}<span className="service-card-count">{String(index+1).padStart(2,'0')}</span><div className="service-directory-copy"><span className="eyebrow">{service.subtitle}</span><h2>{service.title}</h2><p>{service.description}</p></div></div></Link>)}</div></section></>
}
