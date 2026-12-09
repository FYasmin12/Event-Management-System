import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assetUrl } from '../api.js'
import { selectedVendorsKey, vendorCategories } from '../data/eventData.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

function getSelected(){try{return JSON.parse(localStorage.getItem(selectedVendorsKey)||'[]')}catch{return []}}
function priceWithoutTaka(price=''){return String(price).replace(/৳/g,'').trim()}

export default function VendorsPage(){
  const {vendors,content}=useEventSite();const location=useLocation();const showBookingBar=location.state?.fromBookingForm===true;const [category,setCategory]=useState('all');const [selected,setSelected]=useState(getSelected)
  const categories=useMemo(()=>[...new Set([...vendorCategories.map((item)=>item.id),...vendors.map((v)=>v.category)])],[vendors])
  const shown=useMemo(()=>category==='all'?vendors:vendors.filter((vendor)=>vendor.category===category),[category,vendors])
  function toggle(id){const next=selected.includes(id)?selected.filter((value)=>value!==id):[...selected,id];setSelected(next);localStorage.setItem(selectedVendorsKey,JSON.stringify(next))}
  return <>
    <section className="vendors-page-head" style={(content.vendorsHeroImage||content.heroImage)?{'--page-hero-image':`url("${assetUrl(content.vendorsHeroImage||content.heroImage)}")`}:{}}><span className="eyebrow">{content.vendorsEyebrow||'THE PEOPLE WHO MAKE IT HAPPEN'}</span><h1>{content.vendorsTitle||'Our creative'} <em>{content.vendorsHighlight||'partners.'}</em></h1><p>{content.vendorsText||'Meet the photographers, florists, caterers, decorators and makers we love working with. Browse the directory, find your favourites and save a shortlist for your celebration.'}</p></section>
    <section className="vendor-directory">
      <div className="vendor-filter"><label className="vendor-filter-select"><span>FILTER PARTNERS</span><select value={category} onChange={(event)=>setCategory(event.target.value)} aria-label="Filter partners by category"><option value="all">All partners ({vendors.length})</option>{categories.map((value)=>{const item=vendorCategories.find((entry)=>entry.id===value);const label=item?.label||value;const count=vendors.filter((vendor)=>vendor.category===value).length;return <option key={value} value={value}>{label} ({count})</option>})}</select></label><span className="vendor-filter-result">Showing {shown.length} {shown.length===1?'partner':'partners'}</span></div>
      {shown.length?<div className="vendor-directory-grid">{shown.map((vendor,index)=>{const checked=selected.includes(vendor._id);const price=priceWithoutTaka(vendor.price);return <article className="partner-card" key={vendor._id}><div className={`partner-image partner-color-${index%6}`}>{vendor.image?<img src={assetUrl(vendor.image)} alt=""/>:<span aria-hidden="true">{vendor.category==='Florists'?'✿':vendor.category==='Cakes & Bakery'?'♡':'✦'}</span>}<button className={checked?'partner-add picked':'partner-add'} onClick={()=>toggle(vendor._id)} aria-pressed={checked}>{checked?'✓ Shortlisted':'+ Add to my list'}</button><div className="partner-meta"><div><span className="eyebrow">{vendor.category}</span><h2>{vendor.name}</h2><p>{vendor.description}</p><small>{vendor.location}{price&&<> · {price}</>}</small></div></div></div></article>})}</div>:<div className="vendor-empty"><span>♡</span><h2>{category==='all'?'Our partner list is ready.':`${vendorCategories.find((item)=>item.id===category)?.label||category} coming soon.`}</h2><p>{category==='all'?'Our partner directory is ready for our first creative experts. Add partner profiles in the studio dashboard.':'We are still building this part of our creative network. Ask us directly and we’ll be happy to share a recommendation.'}</p><Link to="/contact" className="pill-button pill-berry">Ask for a recommendation <span>↗</span></Link></div>}
    </section>
    {showBookingBar&&<div className="vendor-shortlist-bar"><span><b>{selected.length}</b> on your shortlist</span><Link to="/contact" className="pill-button pill-dark">Back to your booking <span>↗</span></Link></div>}
  </>
}
