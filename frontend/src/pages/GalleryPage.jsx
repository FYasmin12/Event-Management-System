import { assetUrl } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'
import { galleryPageImages } from '../data/eventData.js'

export default function GalleryPage() {
  const { content } = useEventSite()
  const photos = [...new Set([...(content.galleryImages || []), ...galleryPageImages])]
  return <>
    <section className="gallery-page-intro" style={content.heroImage?{'--page-hero-image':`url("${assetUrl(content.heroImage)}")`}:{}}><span className="eyebrow">A FEW DAYS WE STILL THINK ABOUT</span><h1>Little moments,<br/><em>big memories.</em></h1><p>Take a little look around: warm tables, thoughtful details and the happy moments that stay with us long after everyone heads home.</p></section>
    <section className="gallery-page-grid" aria-label="Event gallery">{photos.map((photo,index)=><figure className={`gallery-page-photo gallery-photo-${index%6+1}`} key={`${photo}-${index}`}><img src={assetUrl(photo)} alt={`Adorn Events celebration ${index+1}`} loading={index > 3 ? 'lazy' : 'eager'}/><figcaption>ADORN EVENTS <span> / {String(index+1).padStart(2,'0')}</span></figcaption></figure>)}</section>
  </>
}
