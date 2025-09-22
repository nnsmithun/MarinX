import React, { useEffect, useState } from 'react'

const VesselEvents = ({ vesselId }) => {
  const [events, setEvents] = useState([])

  useEffect(() => {
    if (!vesselId) return

    const fetchEvents = async () => {
      const token = process.env.NEXT_PUBLIC_GFW_API_TOKEN
      const start = '2025-09-01'
      const end = '2025-09-10'
      const url = `https://gateway.api.globalfishingwatch.org/v3/events?vesselId=${vesselId}&type=fishing&start=${start}&end=${end}`

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setEvents(data?.events || [])
    }
    fetchEvents()
  }, [vesselId])

  return (
    <div>
      <h2>Fishing Events</h2>
      {events.length === 0 && <p>No events found</p>}
      <ul>
        {events.map(ev => (
          <li key={ev.id}>
            {ev.type} on {ev.start} at {ev.lat},{ev.lon}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default VesselEvents
