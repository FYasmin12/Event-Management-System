import { assetUrl, isUploadedImage } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

export default function GalleryPage() {
  const { content } = useEventSite()
  const photos = [...new Set((content.galleryImages || []).filter(isUploadedImage))]
  return <>
    <section className="gallery-page-intro" style={(content.galleryHeroImage||content.heroImage)?{'--page-hero-image':`url("${assetUrl(content.galleryHeroImage||content.heroImage)}")`}:{}}><span className="eyebrow">{content.galleryEyebrow||'A FEW DAYS WE STILL THINK ABOUT'}</span><h1>{content.galleryTitle||'Little moments,'}<br/><em>{content.galleryHighlight||'big memories.'}</em></h1><p>{content.galleryText||'Take a little look around: warm tables, thoughtful details and the happy moments that stay with us long after everyone heads home.'}</p></section>
    {photos.length?<section className="gallery-page-grid" aria-label="Event gallery">{photos.map((photo,index)=><figure className={`gallery-page-photo gallery-photo-${index%6+1}`} key={`${photo}-${index}`}><img src={assetUrl(photo)} alt={`Adorn Events celebration ${index+1}`} loading={index > 3 ? 'lazy' : 'eager'}/></figure>)}</section>:<section className="gallery-page-empty"><p>We’re gathering the moments we love. Please check back soon.</p></section>}
  </>
}
