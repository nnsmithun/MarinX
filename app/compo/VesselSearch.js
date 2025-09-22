"use client";
import React, { useEffect, useState } from 'react'

const VesselSearch = () => {
  const [query, setQuery] = useState('POSEIDON')
  const [results, setResults] = useState([])

  useEffect(() => {
    const fetchVessels = async () => {
      const token = process.env.NEXT_PUBLIC_GFW_API_TOKEN
      const url = `https://gateway.api.globalfishingwatch.org/v3/vessels/search?q=${query}`

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setResults(data?.vessels || [])
    }
    fetchVessels()
  }, [query])

  return (
    <div>
      <h2>Vessel Search</h2>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search vessels"
      />
      <ul>
        {results.map(v => (
          <li key={v.id}>
            {v.name} ({v.flag}) – {v.gear}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default VesselSearch
