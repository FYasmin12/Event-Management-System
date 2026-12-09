import { useEffect, useState } from 'react'
import { assetUrl } from '../../api.js'

export default function HeroPhotoCard({ card, index, fallbackImage = '' }) {
  const images = card.images?.length ? card.images : []
  const [frame, setFrame] = useState(index % Math.max(images.length, 1))
  useEffect(() => {
    if (images.length < 2) return undefined
    const timer = window.setInterval(() => setFrame((current) => (current + 1) % images.length), 2900 + index * 230)
    return () => window.clearInterval(timer)
  }, [images.length, index])
  return <div className={`hero-photo-card hero-photo-card-${index + 1}`}>
    {images.length > 0 && <img key={`${images[frame]}-${frame}`} src={assetUrl(images[frame])} alt={`${card.label} event styling`} onError={(event)=>{event.currentTarget.onerror=null;if(fallbackImage)event.currentTarget.src=fallbackImage}} />}
  </div>
}
