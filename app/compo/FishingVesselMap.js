"use client";
import React, { useState, useEffect } from 'react';

const FishingVesselMap = () => {
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [timeFilter, setTimeFilter] = useState('24h');
  const [vesselType, setVesselType] = useState('all');

  // Simulated vessel data for Indian Ocean waters
  const [vessels, setVessels] = useState([
    {
      id: 'IND001',
      name: 'Sagar Ratna',
      type: 'trawler',
      latitude: 10.2,
      longitude: 76.1,
      speed: 3.2,
      heading: 45,
      status: 'fishing',
      catch: 245,
      lastUpdate: new Date(Date.now() - 30000),
      owner: 'Kerala Fisheries Coop',
      registration: 'KL-CCN-2891'
    },
    {
      id: 'IND002',
      name: 'Ocean Pearl',
      type: 'longliner',
      latitude: 12.8,
      longitude: 74.6,
      speed: 5.8,
      heading: 180,
      status: 'transit',
      catch: 89,
      lastUpdate: new Date(Date.now() - 120000),
      owner: 'Mangalore Marine Ltd',
      registration: 'KA-UPI-3456'
    },
    {
      id: 'IND003',
      name: 'Fisherman Pride',
      type: 'gillnetter',
      latitude: 15.3,
      longitude: 73.9,
      speed: 0.5,
      heading: 90,
      status: 'fishing',
      catch: 156,
      lastUpdate: new Date(Date.now() - 45000),
      owner: 'Goa Fisheries Union',
      registration: 'GA-PAJ-7829'
    },
    {
      id: 'IND004',
      name: 'Blue Horizon',
      type: 'tuna_purse',
      latitude: 8.5,
      longitude: 77.2,
      speed: 12.3,
      heading: 270,
      status: 'returning',
      catch: 892,
      lastUpdate: new Date(Date.now() - 15000),
      owner: 'Tamil Nadu Tuna Co',
      registration: 'TN-TNJ-5634'
    },
    {
      id: 'IND005',
      name: 'Coastal Guardian',
      type: 'trawler',
      latitude: 19.1,
      longitude: 72.8,
      speed: 2.1,
      heading: 135,
      status: 'fishing',
      catch: 178,
      lastUpdate: new Date(Date.now() - 75000),
      owner: 'Mumbai Fishermen Assoc',
      registration: 'MH-MUM-9087'
    },
    {
      id: 'IND006',
      name: 'Deep Sea Explorer',
      type: 'longliner',
      latitude: 6.9,
      longitude: 79.8,
      speed: 8.7,
      heading: 30,
      status: 'transit',
      catch: 324,
      lastUpdate: new Date(Date.now() - 90000),
      owner: 'Colombo Deep Sea',
      registration: 'LK-COL-4521'
    },
    {
      id: 'IND007',
      name: 'Monsoon Catch',
      type: 'gillnetter',
      latitude: 21.6,
      longitude: 69.6,
      speed: 1.8,
      heading: 225,
      status: 'anchored',
      catch: 67,
      lastUpdate: new Date(Date.now() - 180000),
      owner: 'Gujarat Marine Corp',
      registration: 'GJ-JMN-3478'
    }
  ]);

  const getVesselColor = (type, status) => {
    const colors = {
      trawler: status === 'fishing' ? '#10B981' : status === 'transit' ? '#3B82F6' : '#6B7280',
      longliner: status === 'fishing' ? '#F59E0B' : status === 'transit' ? '#8B5CF6' : '#6B7280',
      gillnetter: status === 'fishing' ? '#EF4444' : status === 'transit' ? '#06B6D4' : '#6B7280',
      tuna_purse: status === 'fishing' ? '#F97316' : status === 'transit' ? '#EC4899' : '#6B7280'
    };
    return colors[type] || '#6B7280';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'fishing': return '🎣';
      case 'transit': return '⛵';
      case 'anchored': return '⚓';
      case 'returning': return '🏠';
      default: return '🚢';
    }
  };

  const filteredVessels = vessels.filter(vessel => {
    if (vesselType !== 'all' && vessel.type !== vesselType) return false;
    
    const hoursDiff = (Date.now() - vessel.lastUpdate) / (1000 * 60 * 60);
    if (timeFilter === '1h' && hoursDiff > 1) return false;
    if (timeFilter === '6h' && hoursDiff > 6) return false;
    if (timeFilter === '24h' && hoursDiff > 24) return false;
    
    return true;
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVessels(prevVessels => 
        prevVessels.map(vessel => ({
          ...vessel,
          latitude: vessel.latitude + (Math.random() - 0.5) * 0.01,
          longitude: vessel.longitude + (Math.random() - 0.5) * 0.01,
          speed: Math.max(0, vessel.speed + (Math.random() - 0.5) * 1),
          heading: (vessel.heading + (Math.random() - 0.5) * 10) % 360,
          lastUpdate: Date.now() - Math.random() * 300000
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-2">
            Fishing Vessel Tracking System
          </h1>
          <p className="text-slate-300">Real-time monitoring of fishing fleet in Indian EEZ waters</p>
        </div>

        {/* Controls */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-indigo-700/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-amber-400 font-medium mb-2">Time Filter</label>
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              >
                <option value="1h">Last Hour</option>
                <option value="6h">Last 6 Hours</option>
                <option value="24h">Last 24 Hours</option>
                <option value="all">All Vessels</option>
              </select>
            </div>
            
            <div>
              <label className="block text-amber-400 font-medium mb-2">Vessel Type</label>
              <select 
                value={vesselType}
                onChange={(e) => setVesselType(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="trawler">Trawlers</option>
                <option value="longliner">Longliners</option>
                <option value="gillnetter">Gillnetters</option>
                <option value="tuna_purse">Tuna Purse Seiners</option>
              </select>
            </div>

            <div className="flex items-end">
              <div className="text-center">
                <div className="text-amber-400 font-medium mb-1">Active Vessels</div>
                <div className="text-3xl font-bold text-white">{filteredVessels.length}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
              <h3 className="text-xl font-semibold text-white mb-4">Vessel Positions</h3>
              
              {/* Interactive Map */}
              <div className="relative bg-slate-900/50 rounded-lg h-96 overflow-hidden">
                {/* Map Container */}
                <div className="absolute inset-0" style={{
                  backgroundImage: `url('data:image/svg+xml,${encodeURIComponent(`
                    <svg width="100%" height="100%" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="water" patternUnits="userSpaceOnUse" width="4" height="4">
                          <rect width="4" height="4" fill="#1e293b"/>
                          <circle cx="2" cy="2" r="0.5" fill="#334155" opacity="0.3"/>
                        </pattern>
                      </defs>
                      
                      <!-- Ocean Background -->
                      <rect width="100%" height="100%" fill="url(#water)"/>
                      
                      <!-- India Landmass -->
                      <path d="M200 80 L250 60 L320 70 L360 90 L380 120 L370 160 L350 200 L320 240 L280 260 L240 270 L200 260 L180 240 L170 200 L175 160 L190 120 Z" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- Sri Lanka -->
                      <ellipse cx="280" cy="290" rx="15" ry="25" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- Maldives (small dots) -->
                      <circle cx="250" cy="320" r="2" fill="#374151"/>
                      <circle cx="245" cy="330" r="1.5" fill="#374151"/>
                      <circle cx="255" cy="340" r="1" fill="#374151"/>
                      
                      <!-- Lakshadweep -->
                      <circle cx="220" cy="280" r="1.5" fill="#374151"/>
                      <circle cx="215" cy="285" r="1" fill="#374151"/>
                      
                      <!-- Andaman & Nicobar -->
                      <ellipse cx="420" cy="200" rx="8" ry="40" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- Madagascar (partial) -->
                      <path d="M50 280 L70 270 L85 290 L80 340 L60 360 L45 350 L40 320 Z" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- Arabian Peninsula (partial) -->
                      <path d="M150 40 L200 30 L220 50 L210 80 L180 90 L150 85 Z" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- African Coast (partial) -->
                      <path d="M20 100 L50 95 L60 120 L55 180 L45 220 L35 260 L25 300 L15 340 L10 380 L5 400 L0 400 L0 100 Z" fill="#374151" stroke="#4b5563" stroke-width="1"/>
                      
                      <!-- Depth contours -->
                      <path d="M100 150 Q300 140 500 160 Q600 170 700 190" fill="none" stroke="#475569" stroke-width="1" opacity="0.5" stroke-dasharray="2,2"/>
                      <path d="M80 200 Q300 190 520 210 Q620 220 720 240" fill="none" stroke="#475569" stroke-width="1" opacity="0.3" stroke-dasharray="2,2"/>
                      
                      <!-- EEZ Boundaries -->
                      <path d="M150 100 L400 110 L450 180 L420 250 L380 300 L320 330 L250 340 L200 330 L160 300 L140 250 L135 200 L150 150 Z" fill="none" stroke="#fbbf24" stroke-width="2" opacity="0.6" stroke-dasharray="5,5"/>
                      
                      <!-- Coordinate Grid -->
                      <defs>
                        <pattern id="grid" width="80" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 80 0 L 0 0 0 40" fill="none" stroke="#475569" stroke-width="0.5" opacity="0.3"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)"/>
                      
                      <!-- Coordinate Labels -->
                      <text x="50" y="390" fill="#94a3b8" font-size="10" font-family="Arial">60°E</text>
                      <text x="200" y="390" fill="#94a3b8" font-size="10" font-family="Arial">70°E</text>
                      <text x="350" y="390" fill="#94a3b8" font-size="10" font-family="Arial">80°E</text>
                      <text x="500" y="390" fill="#94a3b8" font-size="10" font-family="Arial">90°E</text>
                      <text x="650" y="390" fill="#94a3b8" font-size="10" font-family="Arial">100°E</text>
                      
                      <text x="10" y="50" fill="#94a3b8" font-size="10" font-family="Arial">20°N</text>
                      <text x="10" y="120" fill="#94a3b8" font-size="10" font-family="Arial">15°N</text>
                      <text x="10" y="190" fill="#94a3b8" font-size="10" font-family="Arial">10°N</text>
                      <text x="10" y="260" fill="#94a3b8" font-size="10" font-family="Arial">5°N</text>
                      <text x="10" y="330" fill="#94a3b8" font-size="10" font-family="Arial">0°</text>
                      
                      <!-- Legend -->
                      <rect x="650" y="20" width="140" height="80" fill="#1e293b" stroke="#475569" stroke-width="1" rx="5"/>
                      <text x="720" y="35" fill="#fbbf24" font-size="12" font-family="Arial" text-anchor="middle" font-weight="bold">Indian Ocean</text>
                      <line x1="660" y1="45" x2="680" y2="45" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,5"/>
                      <text x="685" y="49" fill="#94a3b8" font-size="10" font-family="Arial">Indian EEZ</text>
                      <circle cx="670" cy="60" r="3" fill="#374151"/>
                      <text x="685" y="64" fill="#94a3b8" font-size="10" font-family="Arial">Landmass</text>
                      <line x1="660" y1="75" x2="680" y2="75" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
                      <text x="685" y="79" fill="#94a3b8" font-size="10" font-family="Arial">Depth Contour</text>
                    </svg>
                  `)})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}>
                </div>

                {/* Vessel markers overlaid on map */}
                {filteredVessels.map((vessel) => {
                  // Convert lat/lng to map coordinates
                  // Map bounds: 60°E to 100°E, 20°N to 0°N
                  const x = ((vessel.longitude - 60) / 40) * 100;
                  const y = ((20 - vessel.latitude) / 20) * 100;

                  return (
                    <div
                      key={vessel.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                      style={{ 
                        left: `${Math.max(2, Math.min(98, x))}%`, 
                        top: `${Math.max(2, Math.min(98, y))}%`
                      }}
                      onClick={() => setSelectedVessel(selectedVessel?.id === vessel.id ? null : vessel)}
                    >
                      {/* Vessel icon */}
                      <div 
                        className="relative w-6 h-6 transition-all duration-300 group-hover:scale-125 flex items-center justify-center"
                        style={{ 
                          backgroundColor: getVesselColor(vessel.type, vessel.status),
                          transform: `rotate(${vessel.heading}deg)`,
                          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                        }}
                      >
                        <div className="absolute inset-0 bg-white/20 rounded-sm"></div>
                      </div>
                      
                      {/* Speed trail */}
                      {vessel.speed > 2 && (
                        <div 
                          className="absolute top-1/2 left-1/2 origin-left bg-amber-400/60 rounded-full"
                          style={{ 
                            width: `${Math.min(vessel.speed * 3, 30)}px`,
                            height: '2px',
                            transform: `translate(-50%, -50%) rotate(${vessel.heading + 180}deg)`
                          }}
                        />
                      )}

                      {/* Vessel name label */}
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-white bg-slate-800/80 px-2 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {vessel.name}
                      </div>

                      {/* Detailed tooltip */}
                      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-slate-800/95 text-white p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 border border-amber-400/30 backdrop-blur-sm">
                        <div className="font-medium text-amber-400">{vessel.name}</div>
                        <div className="text-sm">{getStatusIcon(vessel.status)} {vessel.status.toUpperCase()}</div>
                        <div className="text-xs text-slate-300">Speed: {vessel.speed.toFixed(1)} knots</div>
                        <div className="text-xs text-slate-300">Heading: {vessel.heading.toFixed(0)}°</div>
                        <div className="text-xs text-slate-300">Catch: {vessel.catch} kg</div>
                        <div className="text-xs text-slate-400">
                          {vessel.latitude.toFixed(3)}°N, {vessel.longitude.toFixed(3)}°E
                        </div>
                      </div>

                      {/* Selection indicator */}
                      {selectedVessel?.id === vessel.id && (
                        <div className="absolute -inset-2 rounded-full border-2 border-amber-400 animate-pulse"></div>
                      )}
                    </div>
                  );
                })}

                {/* Map overlay controls */}
                <div className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-sm rounded-lg p-2 space-y-2">
                  <button className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded text-white text-sm font-bold transition-colors">+</button>
                  <button className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded text-white text-sm font-bold transition-colors">−</button>
                </div>
              </div>

              {/* Map Legend */}
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-sm text-slate-300">Trawler</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-amber-500 rounded"></div>
                  <span className="text-sm text-slate-300">Longliner</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-sm text-slate-300">Gillnetter</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="text-sm text-slate-300">Tuna Purse</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vessel Details Panel */}
          <div className="space-y-6">
            {/* Selected Vessel Details */}
            {selectedVessel ? (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
                <h3 className="text-xl font-semibold text-white mb-4">Vessel Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-amber-400 font-medium text-lg">{selectedVessel.name}</div>
                    <div className="text-slate-300 text-sm">{selectedVessel.registration}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">Type</div>
                      <div className="text-white capitalize">{selectedVessel.type.replace('_', ' ')}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Status</div>
                      <div className="text-white">{getStatusIcon(selectedVessel.status)} {selectedVessel.status}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Speed</div>
                      <div className="text-white">{selectedVessel.speed.toFixed(1)} knots</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Heading</div>
                      <div className="text-white">{selectedVessel.heading.toFixed(0)}°</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-400 text-sm">Position</div>
                    <div className="text-white">{selectedVessel.latitude.toFixed(3)}°N, {selectedVessel.longitude.toFixed(3)}°E</div>
                  </div>

                  <div>
                    <div className="text-slate-400 text-sm">Owner</div>
                    <div className="text-white">{selectedVessel.owner}</div>
                  </div>

                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <div className="text-amber-400 text-sm font-medium">Current Catch</div>
                    <div className="text-2xl font-bold text-white">{selectedVessel.catch} kg</div>
                  </div>

                  <div>
                    <div className="text-slate-400 text-sm">Last Update</div>
                    <div className="text-white">{selectedVessel.lastUpdate.toLocaleTimeString()}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
                <h3 className="text-xl font-semibold text-white mb-4">Vessel Details</h3>
                <p className="text-slate-400">Click on a vessel marker to view details</p>
              </div>
            )}

            {/* Fleet Statistics */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
              <h3 className="text-xl font-semibold text-white mb-4">Fleet Statistics</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-300">Total Vessels</span>
                  <span className="text-amber-400 font-medium">{filteredVessels.length}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-300">Currently Fishing</span>
                  <span className="text-green-400 font-medium">
                    {filteredVessels.filter(v => v.status === 'fishing').length}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-300">In Transit</span>
                  <span className="text-blue-400 font-medium">
                    {filteredVessels.filter(v => v.status === 'transit').length}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-300">Anchored</span>
                  <span className="text-gray-400 font-medium">
                    {filteredVessels.filter(v => v.status === 'anchored').length}
                  </span>
                </div>

                <hr className="border-slate-600" />
                
                <div className="flex justify-between">
                  <span className="text-slate-300">Total Catch Today</span>
                  <span className="text-amber-400 font-medium">
                    {filteredVessels.reduce((sum, v) => sum + v.catch, 0).toLocaleString()} kg
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-300">Average Speed</span>
                  <span className="text-amber-400 font-medium">
                    {(filteredVessels.reduce((sum, v) => sum + v.speed, 0) / filteredVessels.length).toFixed(1)} knots
                  </span>
                </div>
              </div>
            </div>

            {/* Alerts Panel */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
              <h3 className="text-xl font-semibold text-white mb-4">Active Alerts</h3>
              
              <div className="space-y-3">
                <div className="bg-yellow-900/30 border border-yellow-600/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-yellow-400 font-medium text-sm">Weather Advisory</span>
                  </div>
                  <p className="text-yellow-200 text-sm mt-1">Moderate seas expected in Zone 4</p>
                </div>
                
                <div className="bg-blue-900/30 border border-blue-600/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-400 font-medium text-sm">Fishing Zone</span>
                  </div>
                  <p className="text-blue-200 text-sm mt-1">High tuna activity reported in Zone 7</p>
                </div>

                <div className="bg-green-900/30 border border-green-600/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-medium text-sm">System Status</span>
                  </div>
                  <p className="text-green-200 text-sm mt-1">All tracking systems operational</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FishingVesselMap;