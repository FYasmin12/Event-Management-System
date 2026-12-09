import { Link, useParams } from 'react-router-dom'
import { assetUrl } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

export default function ServiceDetailPage() {
  const { serviceId } = useParams()
  const { content } = useEventSite()
  const services = content.services || []
  const service = services.find((item) => item.id === serviceId)
  if (!service) return <section className="service-detail-missing"><p>We couldn’t find that celebration.</p><Link to="/services">See all services →</Link></section>
  const others = services.filter((item) => item.id !== service.id).slice(0, 3)
  return <>
    <section className="service-detail-hero" style={service.image ? { '--detail-image': `url("${assetUrl(service.image)}")` } : {}}>
      <div className="service-detail-hero-copy"><Link to="/services" className="service-back-link">← All services</Link><span className="eyebrow">{service.subtitle}</span><h1>{service.title}</h1><p>{service.description} We’ll shape the details around your people, your venue and the feeling you want everyone to remember.</p><Link to="/contact" className="pill-button pill-cream">Let’s plan yours <span>↗</span></Link></div>
      <span className="service-detail-index">MADE FOR YOUR MOMENT&nbsp; / &nbsp;{service.title.toUpperCase()}</span>
    </section>
    <section className="service-detail-story"><div><span className="eyebrow">YOUR DAY, YOUR WAY</span><h2>A celebration that<br/><em>feels like you.</em></h2></div><div><p>We’ll get to know what matters to you, then bring the right people and thoughtful details together. From the first idea to the final guest leaving, we’ll help the day feel easy, personal and full of joy.</p><p>{service.description} We can shape the plans around your guest list, venue, traditions and budget.</p><Link to="/contact" className="underlined-link">Start a conversation <b>↗</b></Link></div></section>
    <section className="service-detail-includes"><div className="eyebrow">THE LITTLE DETAILS, TAKEN CARE OF</div><h2>How we can help</h2><div className="service-includes-grid">{['Planning & timelines','Creative styling','Venue & trusted partners','On-the-day coordination'].map((item, i)=><article key={item}><span>0{i+1}</span><h3>{item}</h3><p>Thoughtful support, shaped around your celebration and the way you want it to feel.</p></article>)}</div></section>
    <section className="service-detail-more"><span className="eyebrow">A FEW MORE WAYS TO CELEBRATE</span><div className="service-more-grid">{others.map((item)=><Link key={item.id} to={`/services/${item.id}`}><span>{item.subtitle}</span><strong>{item.title}</strong><b>↗</b></Link>)}</div></section>
    <section className="services-bottom-banner"><span className="eyebrow">YOUR IDEA IS A LOVELY PLACE TO START</span><h2>Let’s make it<br/><em>feel like yours.</em></h2><Link className="pill-button pill-dark" to="/contact">Tell us about it <span>↗</span></Link></section>
  </>
}
