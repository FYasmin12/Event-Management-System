import { assetUrl } from '../api.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

const teamNames = ['Samira Rahman','Arif Karim','Nusrat Jahan','Farhan Ahmed','Tania Sultana','Imran Chowdhury','Mehnaz Islam','Rafi Ahmed','Sadia Noor','Sharmin Akter','Mahin Hossain','Maliha Zaman']

export default function AboutPage(){
  const {content}=useEventSite()
  const team=content.teamMembers||[]
  return <>
    <section className="about-page-intro" style={(content.aboutHeroImage||content.heroImage)?{'--page-hero-image':`url("${assetUrl(content.aboutHeroImage||content.heroImage)}")`}:{}}><span className="eyebrow">{content.aboutHeroEyebrow||'A LITTLE ABOUT OUR STUDIO'}</span><h1>{content.aboutHeroTitle||'We believe in'}<br/><em>{content.aboutHeroHighlight||'getting together.'}</em></h1><p>{content.aboutHeroText||'The people, the place cards, the happy tears and one more song. We love all the things that make a gathering feel like yours.'}</p></section>
    <section className="about-feature"><div className="about-photo about-photo-image" style={content.aboutImage?{'--about-photo':`url("${assetUrl(content.aboutImage)}")`}:{}} aria-label="Adorn Events celebration"/><div className="about-copy"><span className="eyebrow">WHY WE DO WHAT WE DO</span><h2>{content.aboutTitle}</h2><p>{content.aboutText}</p><p>We plan with our ears open, our sleeves rolled up and the belief that the little things are often the big things. The best review we can get? You telling your friend, “it felt like us.”</p></div></section>
    <section className="team-section"><header><span className="eyebrow">THE PEOPLE BEHIND THE PLANS</span><h2>A good day takes <em>good people.</em></h2><p>Hover over a portrait to meet the person behind the plans.</p></header><div className="team-grid">{team.slice(0,12).map((person,index)=>{const name=/^Team member\s+\d+$/i.test(person.name||'')?teamNames[index]:person.name;return <article className="team-card" key={`${name}-${index}`} tabIndex="0" aria-label={`${name}, ${person.role||'Event coordinator'}`}><span className="team-card-photo">{person.image&&<img src={assetUrl(person.image)} alt="" loading="lazy"/>}<span className="team-member-overlay"><strong>{name}</strong><small>{person.role||'Event coordinator'}</small></span></span></article>})}</div></section>
  </>
}
