import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'

const FishingEffortMap = () => {
  const [points, setPoints] = useState([])

  useEffect(() => {
    const fetchEffort = async () => {
      const token = process.env.NEXT_PUBLIC_GFW_API_TOKEN
      const start = '2025-09-01'
      const end = '2025-09-10'
      const url = `https://gateway.api.globalfishingwatch.org/v3/4wings/fishing-effort?start=${start}&end=${end}&bbox=-180,-90,180,90&resolution=1`

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setPoints(data?.features || [])
    }
    fetchEffort()
  }, [])

  return (
    <div>
      <h2>Global Fishing Effort Heatmap</h2>
      <MapContainer center={[0, 0]} zoom={2} style={{ height: '500px', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {points.map((f, i) => {
          const [lon, lat] = f.geometry.coordinates
          const value = f.properties.effort || 1
          return (
            <CircleMarker
              key={i}
              center={[lat, lon]}
              radius={Math.log(value + 1) * 2}
              pathOptions={{ color: 'red', opacity: 0.6 }}
            />
          )
        })}
      </MapContainer>
    </div>
  )
}

export default FishingEffortMap
