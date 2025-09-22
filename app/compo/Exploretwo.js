"use client";
import React, { useState } from 'react'
import VesselSearch from '@/app/compo/VesselSearch.js'
import VesselEvents from '@/app/compo/VesselEvents.js'
import FishingEffortMap from '@/app/compo/FishingEffortMap.js'

const Exploretwo = () => {
  const [selectedVessel, setSelectedVessel] = useState(null)

  return (
    <div>
      <h1>Global Fishing Explore</h1>

      {/* Vessels API */}
      <VesselSearch onSelect={setSelectedVessel} />

      {/* Events API */}
      {selectedVessel && <VesselEvents vesselId={selectedVessel.id} />}

      {/* 4Wings API */}
      <FishingEffortMap />
    </div>
  )
}

export default Exploretwo
