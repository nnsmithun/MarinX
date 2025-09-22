"use client";
import React, { useState } from 'react';

const OceanHeatMap = () => {
  const [selectedParameter, setSelectedParameter] = useState('temperature');
  const [selectedDepth, setSelectedDepth] = useState('surface');

  // Simulated oceanographic data for Indian Ocean EEZ
  const oceanData = {
    temperature: {
      surface: [
        [28.5, 29.2, 30.1, 29.8, 28.9, 27.6, 26.8, 27.2, 28.1, 29.0],
        [29.1, 30.2, 31.1, 30.5, 29.7, 28.4, 27.9, 28.3, 29.2, 30.1],
        [30.2, 31.3, 32.0, 31.8, 30.9, 29.6, 29.1, 29.5, 30.4, 31.3],
        [31.0, 32.1, 32.8, 32.6, 31.7, 30.4, 29.9, 30.3, 31.2, 32.1],
        [30.8, 31.9, 32.6, 32.4, 31.5, 30.2, 29.7, 30.1, 31.0, 31.9],
        [29.9, 31.0, 31.7, 31.5, 30.6, 29.3, 28.8, 29.2, 30.1, 31.0],
        [28.7, 29.8, 30.5, 30.3, 29.4, 28.1, 27.6, 28.0, 28.9, 29.8],
        [27.5, 28.6, 29.3, 29.1, 28.2, 26.9, 26.4, 26.8, 27.7, 28.6]
      ],
      depth50: [
        [24.2, 25.1, 26.0, 25.7, 24.8, 23.5, 22.7, 23.1, 24.0, 24.9],
        [25.0, 26.1, 27.0, 26.4, 25.6, 24.3, 23.8, 24.2, 25.1, 26.0],
        [26.1, 27.2, 27.9, 27.7, 26.8, 25.5, 25.0, 25.4, 26.3, 27.2],
        [26.9, 28.0, 28.7, 28.5, 27.6, 26.3, 25.8, 26.2, 27.1, 28.0],
        [26.7, 27.8, 28.5, 28.3, 27.4, 26.1, 25.6, 26.0, 26.9, 27.8],
        [25.8, 26.9, 27.6, 27.4, 26.5, 25.2, 24.7, 25.1, 26.0, 26.9],
        [24.6, 25.7, 26.4, 26.2, 25.3, 24.0, 23.5, 23.9, 24.8, 25.7],
        [23.4, 24.5, 25.2, 25.0, 24.1, 22.8, 22.3, 22.7, 23.6, 24.5]
      ]
    },
    salinity: {
      surface: [
        [35.2, 35.4, 35.6, 35.5, 35.3, 35.1, 34.9, 35.0, 35.2, 35.4],
        [35.3, 35.5, 35.7, 35.6, 35.4, 35.2, 35.0, 35.1, 35.3, 35.5],
        [35.4, 35.6, 35.8, 35.7, 35.5, 35.3, 35.1, 35.2, 35.4, 35.6],
        [35.5, 35.7, 35.9, 35.8, 35.6, 35.4, 35.2, 35.3, 35.5, 35.7],
        [35.4, 35.6, 35.8, 35.7, 35.5, 35.3, 35.1, 35.2, 35.4, 35.6],
        [35.3, 35.5, 35.7, 35.6, 35.4, 35.2, 35.0, 35.1, 35.3, 35.5],
        [35.2, 35.4, 35.6, 35.5, 35.3, 35.1, 34.9, 35.0, 35.2, 35.4],
        [35.1, 35.3, 35.5, 35.4, 35.2, 35.0, 34.8, 34.9, 35.1, 35.3]
      ],
      depth50: [
        [35.8, 36.0, 36.2, 36.1, 35.9, 35.7, 35.5, 35.6, 35.8, 36.0],
        [35.9, 36.1, 36.3, 36.2, 36.0, 35.8, 35.6, 35.7, 35.9, 36.1],
        [36.0, 36.2, 36.4, 36.3, 36.1, 35.9, 35.7, 35.8, 36.0, 36.2],
        [36.1, 36.3, 36.5, 36.4, 36.2, 36.0, 35.8, 35.9, 36.1, 36.3],
        [36.0, 36.2, 36.4, 36.3, 36.1, 35.9, 35.7, 35.8, 36.0, 36.2],
        [35.9, 36.1, 36.3, 36.2, 36.0, 35.8, 35.6, 35.7, 35.9, 36.1],
        [35.8, 36.0, 36.2, 36.1, 35.9, 35.7, 35.5, 35.6, 35.8, 36.0],
        [35.7, 35.9, 36.1, 36.0, 35.8, 35.6, 35.4, 35.5, 35.7, 35.9]
      ]
    },
    chlorophyll: {
      surface: [
        [0.12, 0.15, 0.18, 0.22, 0.28, 0.35, 0.42, 0.38, 0.32, 0.25],
        [0.10, 0.13, 0.16, 0.20, 0.26, 0.33, 0.40, 0.36, 0.30, 0.23],
        [0.08, 0.11, 0.14, 0.18, 0.24, 0.31, 0.38, 0.34, 0.28, 0.21],
        [0.06, 0.09, 0.12, 0.16, 0.22, 0.29, 0.36, 0.32, 0.26, 0.19],
        [0.08, 0.11, 0.14, 0.18, 0.24, 0.31, 0.38, 0.34, 0.28, 0.21],
        [0.10, 0.13, 0.16, 0.20, 0.26, 0.33, 0.40, 0.36, 0.30, 0.23],
        [0.12, 0.15, 0.18, 0.22, 0.28, 0.35, 0.42, 0.38, 0.32, 0.25],
        [0.14, 0.17, 0.20, 0.24, 0.30, 0.37, 0.44, 0.40, 0.34, 0.27]
      ]
    }
  };

  const getColorForValue = (value, parameter, depth = 'surface') => {
    let min, max;
    
    if (parameter === 'temperature') {
      min = depth === 'surface' ? 26 : 22;
      max = depth === 'surface' ? 33 : 29;
    } else if (parameter === 'salinity') {
      min = depth === 'surface' ? 34.8 : 35.4;
      max = depth === 'surface' ? 35.9 : 36.5;
    } else if (parameter === 'chlorophyll') {
      min = 0.05;
      max = 0.45;
    }

    const normalized = Math.min(Math.max((value - min) / (max - min), 0), 1);
    
    // Custom color gradient from blue (cold/low) to red/amber (warm/high)
    if (normalized < 0.25) {
      const t = normalized * 4;
      return `rgb(${Math.round(30 + t * 50)}, ${Math.round(100 + t * 80)}, ${Math.round(255 - t * 100)})`;
    } else if (normalized < 0.5) {
      const t = (normalized - 0.25) * 4;
      return `rgb(${Math.round(80 + t * 90)}, ${Math.round(180 + t * 75)}, ${Math.round(155 - t * 155)})`;
    } else if (normalized < 0.75) {
      const t = (normalized - 0.5) * 4;
      return `rgb(${Math.round(170 + t * 85)}, ${Math.round(255 - t * 55)}, ${Math.round(0)})`;
    } else {
      const t = (normalized - 0.75) * 4;
      return `rgb(${Math.round(255)}, ${Math.round(200 - t * 100)}, ${Math.round(t * 50)})`;
    }
  };

  const getParameterUnit = (param) => {
    switch (param) {
      case 'temperature': return '°C';
      case 'salinity': return 'PSU';
      case 'chlorophyll': return 'mg/m³';
      default: return '';
    }
  };

  const currentData = selectedParameter === 'chlorophyll' 
    ? oceanData[selectedParameter].surface 
    : oceanData[selectedParameter][selectedDepth];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-2">
            Oceanographic Parameters Heat Map
          </h1>
          <p className="text-slate-300">Real-time oceanographic data visualization for Indian EEZ waters</p>
        </div>

        {/* Controls */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-indigo-700/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-amber-400 font-medium mb-2">Parameter</label>
              <select 
                value={selectedParameter}
                onChange={(e) => setSelectedParameter(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              >
                <option value="temperature">Sea Surface Temperature</option>
                <option value="salinity">Salinity</option>
                <option value="chlorophyll">Chlorophyll-a Concentration</option>
              </select>
            </div>
            
            {selectedParameter !== 'chlorophyll' && (
              <div>
                <label className="block text-amber-400 font-medium mb-2">Depth Level</label>
                <select 
                  value={selectedDepth}
                  onChange={(e) => setSelectedDepth(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                >
                  <option value="surface">Surface (0m)</option>
                  <option value="depth50">50m Depth</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Heat Map */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700/50">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-white mb-2">
              {selectedParameter.charAt(0).toUpperCase() + selectedParameter.slice(1)} Distribution
            </h3>
            <p className="text-slate-300 text-sm">
              Geographic distribution across Indian Ocean EEZ • Last updated: {new Date().toLocaleString()}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Heat Map Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-10 gap-1 p-4 bg-slate-900/50 rounded-lg">
                {currentData.map((row, i) =>
                  row.map((value, j) => (
                    <div
                      key={`${i}-${j}`}
                      className="aspect-square rounded-sm relative group cursor-pointer transition-transform hover:scale-110"
                      style={{
                        backgroundColor: getColorForValue(value, selectedParameter, selectedDepth)
                      }}
                    >
                      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {value.toFixed(2)} {getParameterUnit(selectedParameter)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Color Scale Legend */}
            <div className="lg:w-32">
              <div className="bg-slate-900/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-3">Scale</h4>
                <div className="relative h-48 w-8 mx-auto mb-3">
                  {Array.from({ length: 20 }, (_, i) => {
                    const normalized = (19 - i) / 19;
                    return (
                      <div
                        key={i}
                        className="absolute w-full h-3"
                        style={{
                          top: `${i * 12}px`,
                          backgroundColor: getColorForValue(
                            selectedParameter === 'temperature' 
                              ? (selectedDepth === 'surface' ? 26 + normalized * 7 : 22 + normalized * 7)
                              : selectedParameter === 'salinity'
                              ? (selectedDepth === 'surface' ? 34.8 + normalized * 1.1 : 35.4 + normalized * 1.1)
                              : 0.05 + normalized * 0.4,
                            selectedParameter,
                            selectedDepth
                          )
                        }}
                      />
                    );
                  })}
                </div>
                <div className="text-xs text-slate-300 space-y-1">
                  <div className="flex justify-between">
                    <span>Max</span>
                    <span>
                      {selectedParameter === 'temperature' 
                        ? (selectedDepth === 'surface' ? '33' : '29')
                        : selectedParameter === 'salinity'
                        ? (selectedDepth === 'surface' ? '35.9' : '36.5')
                        : '0.45'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Min</span>
                    <span>
                      {selectedParameter === 'temperature' 
                        ? (selectedDepth === 'surface' ? '26' : '22')
                        : selectedParameter === 'salinity'
                        ? (selectedDepth === 'surface' ? '34.8' : '35.4')
                        : '0.05'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-amber-400 text-sm font-medium">Average</div>
              <div className="text-white text-lg font-bold">
                {(currentData.flat().reduce((a, b) => a + b, 0) / currentData.flat().length).toFixed(2)} {getParameterUnit(selectedParameter)}
              </div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-amber-400 text-sm font-medium">Maximum</div>
              <div className="text-white text-lg font-bold">
                {Math.max(...currentData.flat()).toFixed(2)} {getParameterUnit(selectedParameter)}
              </div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-amber-400 text-sm font-medium">Minimum</div>
              <div className="text-white text-lg font-bold">
                {Math.min(...currentData.flat()).toFixed(2)} {getParameterUnit(selectedParameter)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OceanHeatMap;