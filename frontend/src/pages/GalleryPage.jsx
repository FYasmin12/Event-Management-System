import { assetUrl } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

export default function GalleryPage() {
  const { content } = useEventSite()
  const photos = content.galleryImages || []
  return <>
    <section className="gallery-page-intro"><span className="eyebrow">A FEW DAYS WE STILL THINK ABOUT</span><h1>Little moments,<br/><em>big memories.</em></h1><p>Some of the thoughtful details, warm gatherings and happy little moments we’ve had the joy of creating.</p></section>
    <section className="gallery-page-grid" aria-label="Event gallery">{photos.map((photo,index)=><figure className={`gallery-page-photo gallery-photo-${index%6+1}`} key={`${photo}-${index}`}><img src={assetUrl(photo)} alt={`Adorn Events celebration ${index+1}`} loading={index > 3 ? 'lazy' : 'eager'}/><figcaption>ADORN EVENTS <span> / {String(index+1).padStart(2,'0')}</span></figcaption></figure>)}</section>
  </>
}
