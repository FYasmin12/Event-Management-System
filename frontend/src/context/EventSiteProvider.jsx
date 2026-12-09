import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../api.js'
import { defaultSiteContent, sampleVendors } from '../data/eventData.js'

const EventSiteContext = createContext(null)

export function EventSiteProvider({ children }) {
  const [content, setContent] = useState(defaultSiteContent)
  const [vendors, setVendors] = useState(sampleVendors)
  const [loading, setLoading] = useState(true)
  const refresh = useCallback(async () => {
    setLoading(true)
    const [settings, partners] = await Promise.allSettled([apiRequest('/events/content'), apiRequest('/events/vendors')])
    if (settings.status === 'fulfilled') setContent({ ...defaultSiteContent, ...settings.value })
    if (partners.status === 'fulfilled') setVendors([...sampleVendors, ...(partners.value || [])])
    setLoading(false)
  }, [])
  useEffect(() => { refresh() }, [refresh])
  useEffect(() => { document.title = `${content.brandName || 'Adorn Events'} | Celebrations with heart` }, [content.brandName])
  const value = useMemo(() => ({ content, vendors, loading, refresh, setContent, setVendors }), [content, vendors, loading, refresh])
  return <EventSiteContext.Provider value={value}>{children}</EventSiteContext.Provider>
}

export function useEventSite() {
  const value = useContext(EventSiteContext)
  if (!value) throw new Error('useEventSite must be used inside EventSiteProvider')
  return value
}
