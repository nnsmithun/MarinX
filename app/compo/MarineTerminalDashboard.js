"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { Terminal, Database, Fish, Waves, Microscope, BarChart3, Search, Shield, Lock, AlertTriangle, CheckCircle2 } from 'lucide-react';

const MarineTerminalDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [terminalHistory, setTerminalHistory] = useState([
    '> Initializing CMLRE Marine Data Platform...',
    '> Loading classification protocols...',
    '> Analyzing dataset security levels...',
    '> System ready. Type "help" for commands.',
  ]);

  // Real data with proper structure
  const marineJsonData = {
    metadata: {
      platform: "CMLRE Marine Data Platform",
      version: "1.0",
      created_date: "2025-01-20",
      description: "Standardized sample datasets for marine research prototype",
      coordinate_system: "WGS84",
      data_sources: ["NOAA", "OBIS", "NCBI GenBank", "FishBase", "Indian Ocean Data"]
    },
    datasets: {
      "1_oceanographic_data": {
        description: "CTD (Conductivity-Temperature-Depth) profiles from Arabian Sea",
        format: "Standardized JSON",
        sample_count: 10,
        classification: "PUBLIC",
        data: [
          {
            id: "CTD_AS_001",
            timestamp: "2024-03-15T08:30:00Z",
            latitude: 15.2834,
            longitude: 73.9673,
            depth_m: 10,
            temperature_celsius: 28.5,
            salinity_psu: 35.2,
            dissolved_oxygen_ml_l: 4.8,
            chlorophyll_a_mg_m3: 2.1,
            turbidity_ntu: 1.2,
            ph: 8.1,
            station_name: "Arabian Sea Station A1",
            cruise_id: "CMLRE_2024_01",
            data_source: "CMLRE CTD Survey",
            quality_flag: "A"
          }
        ]
      },
      "2_fisheries_data": {
        description: "Commercial fishing vessel data and catch records",
        format: "Standardized JSON", 
        sample_count: 10,
        classification: "RESTRICTED",
        data: [
          {
            id: "FISH_001",
            timestamp: "2024-05-20T06:00:00Z",
            latitude: 15.4909,
            longitude: 73.8278,
            vessel_id: "IND_V_12345",
            vessel_name: "Matsya Sagar",
            species_scientific: "Katsuwonus pelamis",
            species_common: "Skipjack Tuna",
            catch_weight_kg: 450.5,
            fishing_duration_hours: 8.5,
            fishing_method: "Purse Seine",
            sea_surface_temp_c: 28.2,
            vessel_length_m: 24.5,
            crew_size: 12,
            port_origin: "New Mangalore",
            data_source: "Vessel Monitoring System",
            quality_flag: "A"
          }
        ]
      },
      "3_taxonomy_data": {
        description: "Marine species taxonomic classification and morphological data",
        format: "Standardized JSON",
        sample_count: 10,
        classification: "CONFIDENTIAL",
        data: [
          {
            id: "TAX_001",
            timestamp: "2024-07-10T12:00:00Z",
            latitude: 15.2993,
            longitude: 74.1240,
            species_id: "CMLRE_SP_001",
            scientific_name: "Lutjanus argentimaculatus",
            common_name: "Mangrove Red Snapper",
            kingdom: "Animalia",
            phylum: "Chordata",
            class: "Actinopterygii",
            order: "Perciformes",
            family: "Lutjanidae",
            genus: "Lutjanus",
            species: "argentimaculatus",
            length_cm: 45.3,
            weight_g: 1250.0,
            conservation_status: "Least Concern",
            habitat_type: "Coral Reef",
            data_source: "CMLRE Taxonomy Survey",
            quality_flag: "A"
          }
        ]
      },
      "4_edna_data": {
        description: "Environmental DNA sequences and species identification",
        format: "Standardized JSON",
        sample_count: 10,
        classification: "SECRET",
        data: [
          {
            id: "EDNA_001",
            timestamp: "2024-08-05T10:00:00Z",
            latitude: 15.4909,
            longitude: 73.8278,
            sample_id: "WS_AS_001",
            sequence_id: "COI_001",
            gene_marker: "COI",
            sequence_length: 658,
            dna_sequence: "ATGTTCGGTCAACAAACCACAAAGACATTGGAACACTATATTTCATTTTTGGTGCATGAGCAGGAATAGTAGGA...",
            matched_species: "Katsuwonus pelamis",
            confidence_score: 0.98,
            blast_evalue: "2e-145",
            identity_percentage: 99.2,
            data_source: "CMLRE eDNA Survey",
            quality_flag: "A"
          }
        ]
      },
      "5_biodiversity_data": {
        description: "Marine biodiversity indices and species abundance data",
        format: "Standardized JSON",
        sample_count: 10,
        classification: "RESTRICTED",
        data: [
          {
            id: "BIO_001",
            timestamp: "2024-09-10T07:00:00Z",
            latitude: 15.3173,
            longitude: 74.0894,
            site_id: "CORAL_REEF_01",
            habitat_type: "Coral Reef",
            total_species_count: 47,
            shannon_diversity_index: 3.42,
            dominant_species: "Pomacentrus caeruleus",
            threatened_species_count: 2,
            data_source: "CMLRE Biodiversity Survey",
            quality_flag: "A"
          }
        ]
      }
    },
    data_quality_metrics: {
      completeness: 0.94,
      accuracy: 0.96,
      consistency: 0.92,
      timeliness: 0.89,
      total_records: 50000,
      validated_records: 47800,
      flagged_records: 1200,
      duplicate_records: 150
    }
  };

  // Classification analysis
  const getClassificationStats = useCallback(() => {
    const datasets = marineJsonData.datasets || {};
    const stats = {
      PUBLIC: { count: 0, datasets: [] },
      RESTRICTED: { count: 0, datasets: [] },
      CONFIDENTIAL: { count: 0, datasets: [] },
      SECRET: { count: 0, datasets: [] }
    };

    try {
      Object.entries(datasets).forEach(([key, dataset]) => {
        if (dataset && dataset.classification && dataset.sample_count) {
          const classification = dataset.classification;
          if (stats[classification]) {
            stats[classification].count += dataset.sample_count;
            stats[classification].datasets.push(key);
          }
        }
      });
    } catch (error) {
      console.error('Error calculating classification stats:', error);
    }

    return stats;
  }, [marineJsonData.datasets]);

  const classificationStats = getClassificationStats();
  const totalRecords = Object.values(classificationStats).reduce((sum, stat) => sum + stat.count, 0);

  // Classification levels styling
  const classificationLevels = {
    PUBLIC: { color: 'text-green-400', bgColor: 'bg-green-900/20', borderColor: 'border-green-500', icon: CheckCircle2 },
    RESTRICTED: { color: 'text-yellow-400', bgColor: 'bg-yellow-900/20', borderColor: 'border-yellow-500', icon: Shield },
    CONFIDENTIAL: { color: 'text-orange-400', bgColor: 'bg-orange-900/20', borderColor: 'border-orange-500', icon: Lock },
    SECRET: { color: 'text-red-400', bgColor: 'bg-red-900/20', borderColor: 'border-red-500', icon: AlertTriangle }
  };

  const datasetIcons = {
    '1_oceanographic_data': Waves,
    '2_fisheries_data': Fish,
    '3_taxonomy_data': Database,
    '4_edna_data': Microscope,
    '5_biodiversity_data': BarChart3
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDatasetClick = useCallback((datasetKey) => {
    try {
      setSelectedDataset(datasetKey);
      const dataset = marineJsonData.datasets[datasetKey];
      if (dataset) {
        setTerminalHistory(prev => [
          ...prev,
          `> show ${datasetKey}`,
          `Loading ${dataset.description || 'dataset'}...`,
          `Classification: ${dataset.classification || 'UNKNOWN'}`,
          `Found ${dataset.sample_count || 0} records`,
          `Format: ${dataset.format || 'Unknown'}`,
          "Status: Connected to database"
        ]);
      }
    } catch (error) {
      console.error('Error handling dataset click:', error);
    }
  }, [marineJsonData.datasets]);

  const getClassificationStyle = useCallback((classification) => {
    return classificationLevels[classification] || classificationLevels.PUBLIC;
  }, []);

  const TerminalWindow = () => (
    <div className="bg-black border border-green-500 rounded-lg overflow-hidden">
      <div className="bg-gray-900 px-4 py-2 flex items-center gap-2 border-b border-green-500">
        <Terminal className="w-4 h-4 text-green-400" />
        <span className="text-green-400 text-sm font-mono">marine@cmlre:~$</span>
        <div className="ml-auto flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      <div className="p-4 h-64 overflow-y-auto bg-black">
        {terminalHistory.map((line, idx) => (
          <div key={idx} className="text-green-400 font-mono text-sm mb-1">{line}</div>
        ))}
        <div className="flex items-center text-green-400 font-mono text-sm">
          <span className="mr-2">$</span>
          <div className="w-2 h-4 bg-green-400 animate-pulse"></div>
        </div>
      </div>
    </div>
  );

  const ClassificationBadge = ({ classification }) => {
    const style = getClassificationStyle(classification);
    const Icon = style.icon;
    return (
      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-mono ${style.color} ${style.bgColor} border ${style.borderColor}`}>
        <Icon className="w-3 h-3" />
        {classification}
      </div>
    );
  };

  const DatasetCard = ({ datasetKey, dataset }) => {
    const IconComponent = datasetIcons[datasetKey] || Database;
    const isSelected = selectedDataset === datasetKey;
    if (!dataset) return null;
    return (
      <div 
        onClick={() => handleDatasetClick(datasetKey)}
        className={`border rounded-lg p-4 cursor-pointer transition-all hover:border-green-400 ${
          isSelected ? 'border-green-400 bg-green-900/20' : 'border-gray-700 bg-gray-900/50'
        }`}
      >
        <div className="flex items-center gap-3 mb-3">
          <IconComponent className={`w-6 h-6 ${isSelected ? 'text-green-400' : 'text-gray-400'}`} />
          <h3 className={`font-mono text-lg ${isSelected ? 'text-green-400' : 'text-gray-300'}`}>
            {datasetKey.replace(/_/g, ' ').toUpperCase()}
          </h3>
          <span className="ml-auto text-green-400 font-mono text-sm">[{dataset.sample_count || 0}]</span>
        </div>
        <div className="mb-3">
          <ClassificationBadge classification={dataset.classification || 'PUBLIC'} />
        </div>
        <p className="text-gray-400 text-sm mb-3 font-mono">{dataset.description || 'No description available'}</p>
        <div className="bg-black border border-gray-700 rounded p-3">
          <div className="text-green-400 font-mono text-xs">
            <div className="mb-1"><span className="text-gray-500">format:</span> {dataset.format || 'Unknown'}</div>
            <div className="mb-1"><span className="text-gray-500">classification:</span> {dataset.classification || 'UNKNOWN'}</div>
            <div><span className="text-gray-500">records:</span> {dataset.sample_count || 0}</div>
          </div>
        </div>
      </div>
    );
  };

  const ClassificationOverview = () => (
    <div className="mb-6 border border-blue-500 rounded-lg bg-blue-900/20">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-bold text-blue-400">Data Classification Analysis</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {Object.entries(classificationStats).map(([level, data]) => {
            const style = getClassificationStyle(level);
            const Icon = style.icon;
            return (
              <div key={level} className={`p-4 rounded border ${style.borderColor} ${style.bgColor}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${style.color}`} />
                  <span className={`font-mono text-sm ${style.color}`}>{level}</span>
                </div>
                <div className="text-2xl font-bold text-white">{data.count}</div>
                <div className="text-xs text-gray-400">{data.datasets.length} datasets</div>
              </div>
            );
          })}
        </div>
        <div className="text-sm text-gray-400 font-mono">
          <div className="mb-2">Total Records: <span className="text-green-400">{totalRecords}</span></div>
          <div className="mb-2">Total Datasets: <span className="text-green-400">{Object.keys(marineJsonData.datasets).length}</span></div>
          <div>Security Classifications: <span className="text-green-400">4 levels active</span></div>
        </div>
      </div>
    </div>
  );

  const StatusBar = () => (
    <div className="bg-gray-900 border-t border-green-500 px-4 py-2 flex items-center justify-between text-sm font-mono">
      <div className="flex items-center gap-4">
        <span className="text-green-400">STATUS: <span className="text-white">CONNECTED</span></span>
        <span className="text-green-400">PLATFORM: <span className="text-white">{marineJsonData.metadata.platform}</span></span>
        <span className="text-green-400">VERSION: <span className="text-white">{marineJsonData.metadata.version}</span></span>
        <span className="text-green-400">RECORDS: <span className="text-white">{totalRecords}</span></span>
      </div>
      <div className="text-green-400">{currentTime.toISOString().slice(0, 19)}Z</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <div className="container mx-auto p-4">
        {/* Header */}
        <div className="mb-6 border border-green-500 rounded-lg bg-gray-900/30">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-8 h-8 text-green-400" />
              <h1 className="text-2xl font-bold text-green-400">CMLRE Marine Research Database Terminal</h1>
            </div>
            <p className="text-gray-400 text-lg">{marineJsonData.metadata.description}</p>
            <div className="mt-4 flex gap-6 text-sm">
              <span>Created: {marineJsonData.metadata.created_date}</span>
              <span>Version: {marineJsonData.metadata.version}</span>
              <span>Coordinate System: {marineJsonData.metadata.coordinate_system}</span>
              <span>Status: <span className="text-green-400 animate-pulse">ONLINE</span></span>
            </div>
          </div>
        </div>

        {/* Classification Overview */}
        <ClassificationOverview />

        {/* Terminal */}
        <div className="mb-6">
          <TerminalWindow />
        </div>

        {/* Datasets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {Object.entries(marineJsonData.datasets).map(([key, dataset]) => (
            <DatasetCard key={key} datasetKey={key} dataset={dataset} />
          ))}
        </div>

        {/* Selected Dataset Details */}
        {selectedDataset && marineJsonData.datasets[selectedDataset] && (
          <div className="mb-6 border border-green-400 rounded-lg bg-green-900/10">
            <div className="p-6">
              <h2 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Dataset: {selectedDataset.replace(/_/g, ' ').toUpperCase()}
                <ClassificationBadge classification={marineJsonData.datasets[selectedDataset].classification} />
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-green-400 font-bold mb-2">Sample Record:</h3>
                  <div className="bg-black border border-gray-700 rounded p-4">
                    <pre className="text-green-400 text-xs overflow-x-auto">
{JSON.stringify(marineJsonData.datasets[selectedDataset].data[0], null, 2)}
                    </pre>
                  </div>
                </div>
                <div>
                  <h3 className="text-green-400 font-bold mb-2">Dataset Info:</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-500">Records:</span> {marineJsonData.datasets[selectedDataset].sample_count}</div>
                    <div><span className="text-gray-500">Classification:</span> {marineJsonData.datasets[selectedDataset].classification}</div>
                    <div><span className="text-gray-500">Format:</span> {marineJsonData.datasets[selectedDataset].format}</div>
                    <div><span className="text-gray-500">Description:</span> {marineJsonData.datasets[selectedDataset].description}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Data Quality Metrics */}
        <div className="mb-6 border border-green-500 rounded-lg bg-gray-900/30">
          <div className="p-6">
            <h2 className="text-xl font-bold text-green-400 mb-4">System Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{Math.round(marineJsonData.data_quality_metrics.completeness * 100)}%</div>
                <div className="text-gray-400 text-sm">Completeness</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{Math.round(marineJsonData.data_quality_metrics.accuracy * 100)}%</div>
                <div className="text-gray-400 text-sm">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{(marineJsonData.data_quality_metrics.total_records / 1000).toFixed(0)}K</div>
                <div className="text-gray-400 text-sm">Total Records</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{(marineJsonData.data_quality_metrics.validated_records / 1000).toFixed(1)}K</div>
                <div className="text-gray-400 text-sm">Validated</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar />
    </div>
  );
};

export default MarineTerminalDashboard;
