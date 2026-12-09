import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import AboutUsPage from './AboutUsPage.jsx'
import ContactPage from './ContactPage.jsx'
import PolicyContent from '../components/ui/PolicyContent.jsx'
import { apiRequest } from '../api.js'

// About Us and Contact are designed pages. Every policy comes from the database (GET /api/policies/:slug).
const designedPages = { 'about-us': AboutUsPage, contact: ContactPage }

export default function ContentPage() {
  const { slug } = useParams()
  const Designed = designedPages[slug]
  const [state, setState] = useState({ loading: true, policy: null })

  useEffect(() => {
    if (Designed) return undefined
    let cancelled = false
    setState({ loading: true, policy: null })
    apiRequest(`/policies/${encodeURIComponent(slug)}`)
      .then((policy) => { if (!cancelled) setState({ loading: false, policy }) })
      .catch(() => { if (!cancelled) setState({ loading: false, policy: null }) })
    return () => { cancelled = true }
  }, [slug, Designed])

  if (Designed) return <Designed />
  if (state.loading) return <section className="adorn-policy-page"><p className="adorn-policy-loading">Loading policy…</p></section>
  if (!state.policy) return <section className="adorn-policy-page"><div className="adorn-policy-content"><h1>Policy page not found</h1><Link to="/" className="adorn-policy-back">Back home</Link></div></section>
  return (
    <section className="adorn-policy-page"><article className="adorn-policy-content"><p className="eyebrow">ADORN EVENTS · POLICIES</p><h1>{state.policy.title}</h1><PolicyContent text={state.policy.content} /></article></section>
  )
}
