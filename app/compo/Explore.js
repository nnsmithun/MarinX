"use client";
import React, { useEffect, useRef, useState } from 'react';

const DraggablePanel = ({ children, initialPosition = { x: 16, y: 16 }, className = "" }) => {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const panelRef = useRef(null);

  const handleMouseDown = (e) => {
    const rect = panelRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: Math.max(0, Math.min(window.innerWidth - 300, e.clientX - dragOffset.x)),
        y: Math.max(0, Math.min(window.innerHeight - 200, e.clientY - dragOffset.y))
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={panelRef}
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
      className={`bg-white rounded-lg shadow-lg z-1000 ${className}`}
    >
      <div
        onMouseDown={handleMouseDown}
        className="bg-gray-100 px-4 py-2 rounded-t-lg border-b border-gray-200 select-none flex items-center justify-between"
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        </div>
        <span className="text-xs text-gray-500">Drag to move</span>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

const Explore = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [lng] = useState(-70.9);
  const [lat] = useState(42.35);
  const [zoom] = useState(2);
  const [isLoading, setIsLoading] = useState(true);
  const [fishingData, setFishingData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Get GFW API token from environment variables
  const GFW_API_TOKEN = process.env.NEXT_PUBLIC_GFW_API_TOKEN;
  const GFW_BASE_URL = 'https://gateway.api.globalfishingwatch.org';

  useEffect(() => {
    // Check if tokens are available
    if (!GFW_API_TOKEN) {
      console.error('GFW API token not found. Please check your .env.local file');
    }

    if (map.current) return; // initialize map only once

    // Load Leaflet CSS and JS dynamically (completely free!)
    const loadLeafletResources = async () => {
      // Load CSS
      const cssLink = document.createElement('link');
      cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      cssLink.rel = 'stylesheet';
      cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      cssLink.crossOrigin = '';
      document.head.appendChild(cssLink);

      // Load JS
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = initializeMap;
      document.head.appendChild(script);
    };

    loadLeafletResources();
  }, [GFW_API_TOKEN]);

  const initializeMap = () => {
    // Check if Leaflet is loaded
    if (!window.L) {
      console.error('Leaflet not loaded yet');
      setTimeout(initializeMap, 100);
      return;
    }
    
    // Initialize Leaflet map with OpenStreetMap tiles (FREE!)
    map.current = window.L.map(mapContainer.current).setView([lat, lng], zoom);

    // Add OpenStreetMap tile layer (completely free)
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map.current);

    // Alternative free tile providers (uncomment to try different styles):
    
    // Dark theme
    // window.L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    //   attribution: '© OpenStreetMap contributors © CARTO',
    //   maxZoom: 19,
    // }).addTo(map.current);

    // Satellite imagery (free but limited)
    // window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    //   attribution: 'Tiles © Esri',
    //   maxZoom: 17,
    // }).addTo(map.current);

    setIsLoading(false);
    loadGFWFishingData();
  };

  const loadGFWFishingData = async () => {
    if (!GFW_API_TOKEN) {
      console.error('GFW API token required');
      return;
    }

    try {
      // First, generate PNG tiles style for fishing effort
      const styleResponse = await fetch(
        `${GFW_BASE_URL}/v2/4wings/generate-png?` +
        new URLSearchParams({
          'interval': '10days',
          'datasets[0]': 'public-global-fishing-effort:latest',
          'date-range': '2023-01-01,2023-12-31',
          'color': '#ff6b35'
        }),
        {
          headers: {
            'Authorization': `Bearer ${GFW_API_TOKEN}`
          }
        }
      );

      if (!styleResponse.ok) {
        throw new Error(`Failed to generate PNG style: ${styleResponse.status}`);
      }

      const styleData = await styleResponse.json();
      
      // Add the fishing effort layer to the map using Leaflet
      const fishingTileLayer = window.L.tileLayer(styleData.url, {
        attribution: '© Global Fishing Watch',
        opacity: 0.8,
        maxZoom: 12
      });

      fishingTileLayer.addTo(map.current);

      // Add layer control to toggle fishing data
      const baseMaps = {
        "OpenStreetMap": window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        })
      };

      const overlayMaps = {
        "Fishing Effort": fishingTileLayer
      };

      window.L.control.layers(baseMaps, overlayMaps).addTo(map.current);

    } catch (error) {
      console.error('Error loading GFW data:', error);
      // Show user-friendly error message
      const errorDiv = document.createElement('div');
      errorDiv.innerHTML = `
        <div style="background: #ff4444; color: white; padding: 10px; border-radius: 5px; margin: 10px;">
          Error loading fishing data. Please check your GFW API token.
        </div>
      `;
      document.body.appendChild(errorDiv);
      setTimeout(() => errorDiv.remove(), 5000);
    }
  };

  const searchVessel = async (query) => {
    if (!GFW_API_TOKEN) {
      alert('GFW API token required for vessel search. Please add NEXT_PUBLIC_GFW_API_TOKEN to your .env.local file');
      return [];
    }

    try {
      console.log('Searching for vessel:', query);
      const url = `${GFW_BASE_URL}/v3/vessels/search?` +
        new URLSearchParams({
          query: query,
          'datasets[0]': 'public-global-vessel-identity:latest',
          limit: '10',
          offset: '0'
        });
      
      console.log('Request URL:', url);

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${GFW_API_TOKEN}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API Error ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('API Response:', data);
      return data.entries || [];
    } catch (error) {
      console.error('Error searching vessels:', error);
      alert(`Error searching vessels: ${error.message}`);
      return [];
    }
  };

  const handleVesselSearch = async () => {
    if (searchQuery && map.current) {
      const vessels = await searchVessel(searchQuery);
      console.log('Found vessels:', vessels);
      
      // Clear existing markers
      map.current.eachLayer((layer) => {
        if (layer.options && layer.options.isVesselMarker) {
          map.current.removeLayer(layer);
        }
      });

      // Add markers for found vessels
      vessels.forEach((vessel, index) => {
        // For demo purposes, we'll place markers at random locations
        // In a real implementation, you'd get the vessel's actual position
        const randomLat = (Math.random() - 0.5) * 180;
        const randomLng = (Math.random() - 0.5) * 360;
        
        const marker = window.L.marker([randomLat, randomLng], {
          isVesselMarker: true
        }).addTo(map.current);

        marker.bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="margin: 0 0 10px 0; color: #333;">${vessel.shipname || 'Unknown'}</h3>
            <p style="margin: 5px 0;"><strong>Flag:</strong> ${vessel.flag || 'N/A'}</p>
            <p style="margin: 5px 0;"><strong>MMSI:</strong> ${vessel.mmsi || 'N/A'}</p>
            <p style="margin: 5px 0;"><strong>IMO:</strong> ${vessel.imo || 'N/A'}</p>
            <p style="margin: 5px 0;"><strong>Type:</strong> ${vessel.vesselType || 'N/A'}</p>
            <p style="margin: 5px 0;"><strong>Callsign:</strong> ${vessel.callsign || 'N/A'}</p>
          </div>
        `);

        // Fly to first vessel
        if (index === 0) {
          map.current.flyTo([randomLat, randomLng], 8);
        }
      });

      if (vessels.length === 0) {
        alert('No vessels found for your search query.');
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleVesselSearch();
    }
  };

  return (
    <div className="w-full h-screen relative">
      {/* Map Container */}
      <div 
        ref={mapContainer} 
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-1000">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-gray-700">Loading Global Fishing Watch Map...</span>
            </div>
          </div>
        </div>
      )}

      {/* Draggable Search Panel */}
      <DraggablePanel initialPosition={{ x: 16, y: 16 }} className="w-80">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">
          🐟 Vessel Search
        </h2>
        
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Enter MMSI, IMO, or vessel name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleVesselSearch}
            disabled={!searchQuery.trim() || !GFW_API_TOKEN}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            🔍 Search Vessels
          </button>
          
          {!GFW_API_TOKEN && (
            <p className="text-red-500 text-sm">
              ⚠️ Add NEXT_PUBLIC_GFW_API_TOKEN to .env.local
            </p>
          )}
        </div>

        {/* Sample searches */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Try these samples:</p>
          <div className="space-y-1">
            <button 
              onClick={() => setSearchQuery('7831410')}
              className="text-xs text-blue-600 hover:underline block"
            >
              IMO: 7831410 (CLAUDINA)
            </button>
            <button 
              onClick={() => setSearchQuery('224224000')}
              className="text-xs text-blue-600 hover:underline block"
            >
              MMSI: 224224000
            </button>
            <button 
              onClick={() => setSearchQuery('CLAUDINA')}
              className="text-xs text-blue-600 hover:underline block"
            >
              Name: CLAUDINA
            </button>
          </div>
        </div>
      </DraggablePanel>

      {/* Draggable Info Panel */}
      <DraggablePanel initialPosition={{ x: typeof window !== 'undefined' ? window.innerWidth - 280 : 800, y: 16 }} className="w-64">
        <h3 className="text-lg font-semibold mb-2 text-gray-800">
          🗺️ Map Info
        </h3>
        <div className="text-sm text-gray-600 space-y-2">
          <p>• <strong>Base Map:</strong> OpenStreetMap (Free)</p>
          <p>• <strong>Fishing Data:</strong> Global Fishing Watch</p>
          <p>• <strong>Coverage:</strong> Global fishing activity</p>
          <p>• <strong>Updated:</strong> Near real-time</p>
          <p>• <strong>API Status:</strong> {GFW_API_TOKEN ? '✅ Connected' : '❌ No Token'}</p>
        </div>
      </DraggablePanel>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg z-1000">
        <h3 className="text-sm font-semibold mb-2 text-gray-800">
          🎣 Fishing Effort Legend
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gradient-to-r from-yellow-300 to-red-600 rounded"></div>
          <span className="text-xs text-gray-600">Low → High Activity</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Orange/Red areas show higher fishing activity
        </p>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white text-xs p-2 rounded z-1000">
        © Global Fishing Watch | © OpenStreetMap contributors
      </div>
    </div>
  );
};

export default Explore;