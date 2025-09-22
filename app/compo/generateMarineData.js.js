"use client";
import React, { useState, useRef, useEffect } from 'react';
import * as d3 from 'd3';

// Sample marine datasets generator
const generateMarineData = () => {
  const dates = d3.timeDay.range(new Date(2022, 0, 1), new Date(2024, 11, 31));
  
  return {
    // Time series data
    oceanParams: dates.slice(0, 365).map((date, i) => ({
      date,
      temperature: 25 + 5 * Math.sin((i / 365) * 2 * Math.PI) + Math.random() * 2,
      salinity: 35 + 2 * Math.cos((i / 365) * 2 * Math.PI) + Math.random() * 0.5,
      dissolvedOxygen: 6 + 1.5 * Math.sin((i / 365) * 2 * Math.PI + 1) + Math.random() * 0.3,
    })),
    
    // Fisheries CPUE data
    cpue: dates.slice(0, 100).map((date, i) => ({
      date,
      cpue: Math.max(0, 15 + 10 * Math.sin((i / 100) * 4 * Math.PI) + Math.random() * 5),
      species: ['Tuna', 'Salmon', 'Cod', 'Sardine'][i % 4]
    })),
    
    // Coral bleaching data
    coralBleaching: dates.slice(0, 50).map((date, i) => ({
      date,
      bleachingPercent: Math.max(0, Math.min(100, 20 + 30 * Math.sin((i / 50) * 3 * Math.PI) + Math.random() * 15)),
      thermalStressDays: Math.floor(Math.random() * 30) + 5
    })),
    
    // Species catch data
    speciesCatch: [
      { species: 'Tuna', weight: 1250, method: 'Longline', count: 45 },
      { species: 'Salmon', weight: 890, method: 'Net', count: 67 },
      { species: 'Cod', weight: 1100, method: 'Trawl', count: 89 },
      { species: 'Sardine', weight: 450, method: 'Seine', count: 234 },
      { species: 'Mackerel', weight: 680, method: 'Net', count: 156 },
      { species: 'Halibut', weight: 320, method: 'Longline', count: 23 },
      { species: 'Anchovy', weight: 180, method: 'Seine', count: 445 },
      { species: 'Herring', weight: 290, method: 'Net', count: 298 }
    ],
    
    // Fish morphometric data
    fishMorpho: Array.from({length: 200}, (_, i) => {
      const length = 10 + Math.random() * 50;
      const weight = Math.pow(length, 2.8) * (0.008 + Math.random() * 0.004);
      const species = ['Tuna', 'Salmon', 'Cod', 'Sardine', 'Mackerel'][Math.floor(Math.random() * 5)];
      return {
        id: i,
        length,
        weight,
        species,
        age: Math.floor(length / 6) + Math.random() * 2,
        otolithLength: length * 0.15 + Math.random() * 2
      };
    }),
    
    // Chlorophyll depth data
    chlorophyllDepth: Array.from({length: 300}, () => ({
      depth: Math.random() * 200,
      chlorophyll: Math.max(0, 3 - Math.random() * 2.5),
      site: ['Coral Reef', 'Open Ocean', 'Coastal'][Math.floor(Math.random() * 3)],
      method: ['Trawl', 'Net', 'Seine'][Math.floor(Math.random() * 3)]
    })),
    
    // Biodiversity data
    biodiversity: [
      { habitat: 'Coral Reef', shannon: 3.2, simpson: 0.89, endemic: 45, threatened: 12, totalSpecies: 180 },
      { habitat: 'Seagrass', shannon: 2.8, simpson: 0.82, endemic: 23, threatened: 8, totalSpecies: 95 },
      { habitat: 'Mangrove', shannon: 2.9, simpson: 0.85, endemic: 34, threatened: 18, totalSpecies: 120 },
      { habitat: 'Rocky Shore', shannon: 2.1, simpson: 0.75, endemic: 18, threatened: 15, totalSpecies: 78 },
      { habitat: 'Sandy Bottom', shannon: 1.9, simpson: 0.68, endemic: 12, threatened: 6, totalSpecies: 65 },
      { habitat: 'Deep Sea', shannon: 2.5, simpson: 0.79, endemic: 34, threatened: 22, totalSpecies: 89 }
    ],
    
    // Coral health data
    coralHealth: [
      { site: 'Reef A', live: 65, bleached: 20, dead: 15, thermalStress: 12, humanImpact: 3.2 },
      { site: 'Reef B', live: 45, bleached: 35, dead: 20, thermalStress: 18, humanImpact: 7.8 },
      { site: 'Reef C', live: 78, bleached: 12, dead: 10, thermalStress: 8, humanImpact: 2.1 },
      { site: 'Reef D', live: 35, bleached: 45, dead: 20, thermalStress: 22, humanImpact: 8.9 },
      { site: 'Reef E', live: 58, bleached: 28, dead: 14, thermalStress: 15, humanImpact: 5.5 },
      { site: 'Reef F', live: 72, bleached: 18, dead: 10, thermalStress: 9, humanImpact: 2.8 }
    ],
    
    // Phytoplankton data
    phytoplankton: Array.from({length: 150}, (_, i) => ({
      date: new Date(2024, 0, 1 + i),
      diatoms: 30 + Math.random() * 20,
      dinoflagellates: 15 + Math.random() * 15,
      cyanobacteria: 10 + Math.random() * 8,
      others: 8 + Math.random() * 5,
      cellSize: 5 + Math.random() * 15
    })),
    
    // Gene expression data
    geneExpression: [
      { gene: 'HSP70', foldChange: 2.3, pValue: 0.001, condition: 'Heat Stress' },
      { gene: 'SOD1', foldChange: 1.8, pValue: 0.005, condition: 'Oxidative Stress' },
      { gene: 'MT1', foldChange: 3.1, pValue: 0.0001, condition: 'Metal Exposure' },
      { gene: 'GST', foldChange: 1.5, pValue: 0.02, condition: 'Chemical Stress' },
      { gene: 'CAT', foldChange: 2.1, pValue: 0.003, condition: 'Oxidative Stress' },
      { gene: 'CYP1A', foldChange: 4.2, pValue: 0.0001, condition: 'Pollution' },
      { gene: 'AChE', foldChange: -1.7, pValue: 0.01, condition: 'Neurotoxin' },
      { gene: 'VTG', foldChange: -2.4, pValue: 0.002, condition: 'Endocrine Disruptor' }
    ]
  };
};

const MarineVizDashboard = () => {
  const [activeTab, setActiveTab] = useState('timeSeries');
  const [data] = useState(generateMarineData());
  const tooltipRef = useRef(null);

  // Chart refs
  const oceanParamsRef = useRef(null);
  const cpueRef = useRef(null);
  const coralBleachingRef = useRef(null);
  const speciesCatchRef = useRef(null);
  const dominantSpeciesRef = useRef(null);
  const morphoScatterRef = useRef(null);
  const otolithAgeRef = useRef(null);
  const tempCatchRef = useRef(null);
  const chlorophyllBoxRef = useRef(null);
  const catchVariabilityRef = useRef(null);
  const speciesCompositionRef = useRef(null);
  const phytoplanktonRef = useRef(null);
  const biodiversityRadarRef = useRef(null);
  const endemicPieRef = useRef(null);
  const coralStackedRef = useRef(null);
  const reefConditionRef = useRef(null);
  const volcanoPlotRef = useRef(null);
  const lengthWeightRegressionRef = useRef(null);

  useEffect(() => {
    if (activeTab === 'timeSeries') {
      drawOceanParams();
      drawCPUE();
      drawCoralBleaching();
    } else if (activeTab === 'barCharts') {
      drawSpeciesCatch();
      drawDominantSpecies();
    } else if (activeTab === 'scatterPlots') {
      drawMorphoScatter();
      drawOtolithAge();
      drawTempCatch();
    } else if (activeTab === 'distributions') {
      drawChlorophyllBox();
      drawCatchVariability();
    } else if (activeTab === 'stackedCharts') {
      drawSpeciesComposition();
      drawPhytoplankton();
    } else if (activeTab === 'biodiversity') {
      drawBiodiversityRadar();
      drawEndemicPie();
    } else if (activeTab === 'coral') {
      drawCoralStacked();
      drawReefCondition();
    } else if (activeTab === 'molecular') {
      drawVolcanoPlot();
      drawLengthWeightRegression();
    }
  }, [activeTab, data]);

  // Tooltip helpers
  const showTooltip = (html, event) => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;
    tooltip.style.display = 'block';
    tooltip.innerHTML = html;
    tooltip.style.left = (event.pageX + 10) + 'px';
    tooltip.style.top = (event.pageY + 10) + 'px';
  };

  const hideTooltip = () => {
    if (tooltipRef.current) {
      tooltipRef.current.style.display = 'none';
    }
  };

  // Helper function for least squares regression
  const leastSquares = (xSeries, ySeries) => {
    const reduceSumFunc = (prev, cur) => prev + cur;
    const xBar = xSeries.reduce(reduceSumFunc) / xSeries.length;
    const yBar = ySeries.reduce(reduceSumFunc) / ySeries.length;
    const ssXX = xSeries.map(d => (d - xBar) ** 2).reduce(reduceSumFunc);
    const ssYY = ySeries.map(d => (d - yBar) ** 2).reduce(reduceSumFunc);
    const ssXY = xSeries.map((d, i) => (d - xBar) * (ySeries[i] - yBar)).reduce(reduceSumFunc);
    const slope = ssXY / ssXX;
    const intercept = yBar - (xBar * slope);
    const rSquare = (ssXY ** 2) / (ssXX * ssYY);
    return { slope, intercept, rSquare };
  };

  // TIME SERIES CHARTS
  const drawOceanParams = () => {
    const svg = d3.select(oceanParamsRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 40, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleTime()
      .domain(d3.extent(data.oceanParams, d => d.date))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data.oceanParams, d => Math.max(d.temperature, d.salinity, d.dissolvedOxygen * 6))])
      .range([height, 0]);
    
    const line = d3.line()
      .x(d => xScale(d.date))
      .curve(d3.curveCardinal);
    
    // Temperature line
    g.append('path')
      .datum(data.oceanParams)
      .attr('fill', 'none')
      .attr('stroke', '#e74c3c')
      .attr('stroke-width', 2)
      .attr('d', line.y(d => yScale(d.temperature)));
    
    // Salinity line
    g.append('path')
      .datum(data.oceanParams)
      .attr('fill', 'none')
      .attr('stroke', '#3498db')
      .attr('stroke-width', 2)
      .attr('d', line.y(d => yScale(d.salinity)));
    
    // Dissolved Oxygen line
    g.append('path')
      .datum(data.oceanParams)
      .attr('fill', 'none')
      .attr('stroke', '#2ecc71')
      .attr('stroke-width', 2)
      .attr('d', line.y(d => yScale(d.dissolvedOxygen * 6)));
    
    // Axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).tickFormat(d3.timeFormat('%b')));
    
    g.append('g')
      .call(d3.axisLeft(yScale));
    
    // Legend
    const legend = g.append('g').attr('transform', `translate(${width + 10}, 20)`);
    [
      { color: '#e74c3c', label: 'Temperature (°C)' },
      { color: '#3498db', label: 'Salinity (psu)' },
      { color: '#2ecc71', label: 'DO (mg/L × 6)' }
    ].forEach((item, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 20})`);
      legendRow.append('rect').attr('width', 15).attr('height', 2).attr('fill', item.color);
      legendRow.append('text').attr('x', 20).attr('y', 4).style('font-size', '12px').text(item.label);
    });
  };

  const drawCPUE = () => {
    const svg = d3.select(cpueRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 40, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 250 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleTime()
      .domain(d3.extent(data.cpue, d => d.date))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data.cpue, d => d.cpue)])
      .range([height, 0]);
    
    const colorScale = d3.scaleOrdinal(d3.schemeCategory10);
    const species = [...new Set(data.cpue.map(d => d.species))];
    
    species.forEach(sp => {
      const speciesData = data.cpue.filter(d => d.species === sp);
      const line = d3.line()
        .x(d => xScale(d.date))
        .y(d => yScale(d.cpue))
        .curve(d3.curveCardinal);
      
      g.append('path')
        .datum(speciesData)
        .attr('fill', 'none')
        .attr('stroke', colorScale(sp))
        .attr('stroke-width', 2)
        .attr('d', line);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  const drawCoralBleaching = () => {
    const svg = d3.select(coralBleachingRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 40, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 250 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.coralBleaching, d => d.thermalStressDays))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.coralBleaching, d => d.bleachingPercent))
      .range([height, 0]);
    
    g.selectAll('.dot')
      .data(data.coralBleaching)
      .enter().append('circle')
      .attr('cx', d => xScale(d.thermalStressDays))
      .attr('cy', d => yScale(d.bleachingPercent))
      .attr('r', 4)
      .attr('fill', '#ff6b6b')
      .attr('opacity', 0.7)
      .on('mouseover', (event, d) => {
        showTooltip(`Thermal Stress: ${d.thermalStressDays} days<br/>Bleaching: ${d.bleachingPercent.toFixed(1)}%`, event);
      })
      .on('mouseout', hideTooltip);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  // BAR CHARTS
  const drawSpeciesCatch = () => {
    const svg = d3.select(speciesCatchRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 80, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleBand()
      .domain(data.speciesCatch.map(d => d.species))
      .range([0, width])
      .padding(0.1);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data.speciesCatch, d => d.weight)])
      .range([height, 0]);
    
    const colorScale = d3.scaleOrdinal(d3.schemeSet3);
    
    g.selectAll('.bar')
      .data(data.speciesCatch)
      .enter().append('rect')
      .attr('x', d => xScale(d.species))
      .attr('width', xScale.bandwidth())
      .attr('y', d => yScale(d.weight))
      .attr('height', d => height - yScale(d.weight))
      .attr('fill', d => colorScale(d.method))
      .on('mouseover', (event, d) => {
        showTooltip(`${d.species}<br/>Weight: ${d.weight} kg<br/>Method: ${d.method}`, event);
      })
      .on('mouseout', hideTooltip);
    
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale))
      .selectAll('text')
      .style('text-anchor', 'end')
      .attr('dx', '-.8em')
      .attr('dy', '.15em')
      .attr('transform', 'rotate(-45)');
    
    g.append('g').call(d3.axisLeft(yScale));
  };

  const drawDominantSpecies = () => {
    const svg = d3.select(dominantSpeciesRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 80, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Separate dominant (count > 100) vs rare species
    const dominant = data.speciesCatch.filter(d => d.count > 100);
    const rare = data.speciesCatch.filter(d => d.count <= 100);
    
    const chartData = [
      { category: 'Dominant Species', count: dominant.length },
      { category: 'Rare Species', count: rare.length }
    ];
    
    const xScale = d3.scaleBand()
      .domain(chartData.map(d => d.category))
      .range([0, width])
      .padding(0.3);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(chartData, d => d.count)])
      .range([height, 0]);
    
    g.selectAll('.bar')
      .data(chartData)
      .enter().append('rect')
      .attr('x', d => xScale(d.category))
      .attr('width', xScale.bandwidth())
      .attr('y', d => yScale(d.count))
      .attr('height', d => height - yScale(d.count))
      .attr('fill', (d, i) => i === 0 ? '#2ecc71' : '#e74c3c')
      .on('mouseover', (event, d) => {
        const species = d.category === 'Dominant Species' ? dominant : rare;
        const speciesList = species.map(s => s.species).join(', ');
        showTooltip(`${d.category}: ${d.count}<br/>Species: ${speciesList}`, event);
      })
      .on('mouseout', hideTooltip);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  // SCATTER PLOTS
  const drawMorphoScatter = () => {
    const svg = d3.select(morphoScatterRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.length))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.weight))
      .range([height, 0]);
    
    const colorScale = d3.scaleOrdinal(d3.schemeCategory10);
    
    g.selectAll('.dot')
      .data(data.fishMorpho)
      .enter().append('circle')
      .attr('cx', d => xScale(d.length))
      .attr('cy', d => yScale(d.weight))
      .attr('r', 4)
      .attr('fill', d => colorScale(d.species))
      .attr('opacity', 0.7)
      .on('mouseover', (event, d) => {
        showTooltip(`${d.species}<br/>Length: ${d.length.toFixed(1)} cm<br/>Weight: ${d.weight.toFixed(1)} g`, event);
      })
      .on('mouseout', hideTooltip);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Add regression line
    const regression = leastSquares(
      data.fishMorpho.map(d => d.length),
      data.fishMorpho.map(d => d.weight)
    );
    
    const x1 = d3.min(data.fishMorpho, d => d.length);
    const x2 = d3.max(data.fishMorpho, d => d.length);
    const y1 = regression.slope * x1 + regression.intercept;
    const y2 = regression.slope * x2 + regression.intercept;
    
    g.append('line')
      .attr('x1', xScale(x1))
      .attr('y1', yScale(y1))
      .attr('x2', xScale(x2))
      .attr('y2', yScale(y2))
      .attr('stroke', '#e74c3c')
      .attr('stroke-width', 2);
  };

  const drawOtolithAge = () => {
    const svg = d3.select(otolithAgeRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.otolithLength))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.age))
      .range([height, 0]);
    
    g.selectAll('.dot')
      .data(data.fishMorpho)
      .enter().append('circle')
      .attr('cx', d => xScale(d.otolithLength))
      .attr('cy', d => yScale(d.age))
      .attr('r', 3)
      .attr('fill', '#3498db')
      .attr('opacity', 0.6);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  const drawTempCatch = () => {
    const svg = d3.select(tempCatchRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Create correlation data
    const correlationData = data.oceanParams.slice(0, data.speciesCatch.length).map((ocean, i) => ({
      temperature: ocean.temperature,
      catchWeight: data.speciesCatch[i].weight
    }));
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(correlationData, d => d.temperature))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(correlationData, d => d.catchWeight))
      .range([height, 0]);
    
    g.selectAll('.dot')
      .data(correlationData)
      .enter().append('circle')
      .attr('cx', d => xScale(d.temperature))
      .attr('cy', d => yScale(d.catchWeight))
      .attr('r', 4)
      .attr('fill', '#e67e22')
      .attr('opacity', 0.7);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  // BOX PLOTS
  const drawChlorophyllBox = () => {
    const svg = d3.select(chlorophyllBoxRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 60, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const sites = [...new Set(data.chlorophyllDepth.map(d => d.site))];
    
    const xScale = d3.scaleBand()
      .domain(sites)
      .range([0, width])
      .padding(0.1);
    
    const allValues = data.chlorophyllDepth.map(d => d.chlorophyll);
    const yScale = d3.scaleLinear()
      .domain(d3.extent(allValues))
      .range([height, 0]);
    
    sites.forEach(site => {
      const siteData = data.chlorophyllDepth.filter(d => d.site === site).map(d => d.chlorophyll).sort(d3.ascending);
      const q1 = d3.quantile(siteData, 0.25);
      const median = d3.quantile(siteData, 0.5);
      const q3 = d3.quantile(siteData, 0.75);
      const iqr = q3 - q1;
      const min = Math.max(d3.min(siteData), q1 - 1.5 * iqr);
      const max = Math.min(d3.max(siteData), q3 + 1.5 * iqr);
      
      const x = xScale(site) + xScale.bandwidth() / 2;
      const boxWidth = xScale.bandwidth() * 0.6;
      
      // Box
      g.append('rect')
        .attr('x', x - boxWidth / 2)
        .attr('y', yScale(q3))
        .attr('width', boxWidth)
        .attr('height', yScale(q1) - yScale(q3))
        .attr('fill', '#3498db')
        .attr('opacity', 0.7)
        .attr('stroke', '#2c3e50');
      
      // Median line
      g.append('line')
        .attr('x1', x - boxWidth / 2)
        .attr('x2', x + boxWidth / 2)
        .attr('y1', yScale(median))
        .attr('y2', yScale(median))
        .attr('stroke', '#2c3e50')
        .attr('stroke-width', 2);
      
      // Whiskers
      g.append('line')
        .attr('x1', x).attr('x2', x)
        .attr('y1', yScale(min)).attr('y2', yScale(q1))
        .attr('stroke', '#2c3e50');
      
      g.append('line')
        .attr('x1', x).attr('x2', x)
        .attr('y1', yScale(max)).attr('y2', yScale(q3))
        .attr('stroke', '#2c3e50');
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  const drawCatchVariability = () => {
    const svg = d3.select(catchVariabilityRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 60, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const methods = [...new Set(data.chlorophyllDepth.map(d => d.method))];
    
    const xScale = d3.scaleBand()
      .domain(methods)
      .range([0, width])
      .padding(0.1);
    
    // Generate catch data for each method
    const catchData = methods.map(method => {
      return Array.from({length: 50}, () => ({
        method,
        catch: Math.max(0, 100 + (Math.random() - 0.5) * 80)
      }));
    }).flat();
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(catchData, d => d.catch))
      .range([height, 0]);
    
    methods.forEach(method => {
      const methodData = catchData.filter(d => d.method === method).map(d => d.catch).sort(d3.ascending);
      const q1 = d3.quantile(methodData, 0.25);
      const median = d3.quantile(methodData, 0.5);
      const q3 = d3.quantile(methodData, 0.75);
      const iqr = q3 - q1;
      const min = Math.max(d3.min(methodData), q1 - 1.5 * iqr);
      const max = Math.min(d3.max(methodData), q3 + 1.5 * iqr);
      
      const x = xScale(method) + xScale.bandwidth() / 2;
      const boxWidth = xScale.bandwidth() * 0.6;
      
      // Violin-like distribution
      const bins = d3.histogram().domain([min, max]).thresholds(10)(methodData);
      const maxBinLength = d3.max(bins, d => d.length);
      const violinWidth = boxWidth * 0.8;
      
      bins.forEach(bin => {
        if (bin.length > 0) {
          const binWidth = (bin.length / maxBinLength) * violinWidth;
          const y = yScale((bin.x0 + bin.x1) / 2);
          
          g.append('rect')
            .attr('x', x - binWidth / 2)
            .attr('y', y - 2)
            .attr('width', binWidth)
            .attr('height', 4)
            .attr('fill', '#9b59b6')
            .attr('opacity', 0.6);
        }
      });
      
      // Box plot overlay
      g.append('rect')
        .attr('x', x - 5)
        .attr('y', yScale(q3))
        .attr('width', 10)
        .attr('height', yScale(q1) - yScale(q3))
        .attr('fill', '#2c3e50')
        .attr('opacity', 0.8);
      
      g.append('line')
        .attr('x1', x - 5).attr('x2', x + 5)
        .attr('y1', yScale(median)).attr('y2', yScale(median))
        .attr('stroke', 'white').attr('stroke-width', 2);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  // STACKED AREA CHARTS
  const drawSpeciesComposition = () => {
    const svg = d3.select(speciesCompositionRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 40, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Create time series data for species composition
    const timeData = data.cpue.slice(0, 30).map(d => ({
      date: d.date,
      Tuna: Math.max(0, 25 + Math.random() * 10),
      Salmon: Math.max(0, 20 + Math.random() * 8),
      Cod: Math.max(0, 15 + Math.random() * 12),
      Sardine: Math.max(0, 40 + Math.random() * 15)
    }));
    
    const keys = ['Tuna', 'Salmon', 'Cod', 'Sardine'];
    const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12'];
    
    const xScale = d3.scaleTime()
      .domain(d3.extent(timeData, d => d.date))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(timeData, d => keys.reduce((sum, key) => sum + d[key], 0))])
      .range([height, 0]);
    
    const stack = d3.stack().keys(keys);
    const stackedData = stack(timeData);
    
    const area = d3.area()
      .x(d => xScale(d.data.date))
      .y0(d => yScale(d[0]))
      .y1(d => yScale(d[1]))
      .curve(d3.curveCardinal);
    
    stackedData.forEach((layer, i) => {
      g.append('path')
        .datum(layer)
        .attr('fill', colors[i])
        .attr('opacity', 0.8)
        .attr('d', area);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Legend
    const legend = g.append('g').attr('transform', `translate(${width + 20}, 20)`);
    keys.forEach((key, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 20})`);
      legendRow.append('rect').attr('width', 15).attr('height', 15).attr('fill', colors[i]);
      legendRow.append('text').attr('x', 20).attr('y', 12).style('font-size', '12px').text(key);
    });
  };

  const drawPhytoplankton = () => {
    const svg = d3.select(phytoplanktonRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 40, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const keys = ['diatoms', 'dinoflagellates', 'cyanobacteria', 'others'];
    const colors = ['#27ae60', '#e67e22', '#3498db', '#9b59b6'];
    
    const xScale = d3.scaleTime()
      .domain(d3.extent(data.phytoplankton, d => d.date))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data.phytoplankton, d => keys.reduce((sum, key) => sum + d[key], 0))])
      .range([height, 0]);
    
    const stack = d3.stack().keys(keys);
    const stackedData = stack(data.phytoplankton);
    
    const area = d3.area()
      .x(d => xScale(d.data.date))
      .y0(d => yScale(d[0]))
      .y1(d => yScale(d[1]))
      .curve(d3.curveCardinal);
    
    stackedData.forEach((layer, i) => {
      g.append('path')
        .datum(layer)
        .attr('fill', colors[i])
        .attr('opacity', 0.7)
        .attr('d', area);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Legend
    const legend = g.append('g').attr('transform', `translate(${width + 20}, 20)`);
    keys.forEach((key, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 20})`);
      legendRow.append('rect').attr('width', 15).attr('height', 15).attr('fill', colors[i]);
      legendRow.append('text').attr('x', 20).attr('y', 12).style('font-size', '12px').text(key);
    });
  };

  // BIODIVERSITY CHARTS
  const drawBiodiversityRadar = () => {
    const svg = d3.select(biodiversityRadarRef.current);
    svg.selectAll('*').remove();
    
    const width = 400;
    const height = 400;
    const margin = 60;
    const radius = Math.min(width, height) / 2 - margin;
    
    const g = svg.append('g').attr('transform', `translate(${width/2},${height/2})`);
    
    const angleSlice = Math.PI * 2 / data.biodiversity.length;
    
    const rScale = d3.scaleLinear()
      .domain([0, d3.max(data.biodiversity, d => Math.max(d.shannon, d.simpson * 4))])
      .range([0, radius]);
    
    // Draw grid circles
    [0.25, 0.5, 0.75, 1].forEach(r => {
      g.append('circle')
        .attr('r', radius * r)
        .attr('fill', 'none')
        .attr('stroke', '#ddd')
        .attr('stroke-width', 1);
    });
    
    // Draw axes
    data.biodiversity.forEach((d, i) => {
      const angle = i * angleSlice - Math.PI / 2;
      
      g.append('line')
        .attr('x1', 0).attr('y1', 0)
        .attr('x2', radius * Math.cos(angle))
        .attr('y2', radius * Math.sin(angle))
        .attr('stroke', '#ccc');
      
      g.append('text')
        .attr('x', (radius + 20) * Math.cos(angle))
        .attr('y', (radius + 20) * Math.sin(angle))
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .style('font-size', '11px')
        .text(d.habitat);
    });
    
    // Shannon diversity polygon
    const shannonPoints = data.biodiversity.map((d, i) => {
      const angle = i * angleSlice - Math.PI / 2;
      return [rScale(d.shannon) * Math.cos(angle), rScale(d.shannon) * Math.sin(angle)];
    });
    
    g.append('polygon')
      .attr('points', shannonPoints.map(d => d.join(',')).join(' '))
      .attr('fill', '#e74c3c')
      .attr('opacity', 0.3)
      .attr('stroke', '#e74c3c')
      .attr('stroke-width', 2);
    
    // Simpson diversity polygon
    const simpsonPoints = data.biodiversity.map((d, i) => {
      const angle = i * angleSlice - Math.PI / 2;
      return [rScale(d.simpson * 4) * Math.cos(angle), rScale(d.simpson * 4) * Math.sin(angle)];
    });
    
    g.append('polygon')
      .attr('points', simpsonPoints.map(d => d.join(',')).join(' '))
      .attr('fill', '#3498db')
      .attr('opacity', 0.3)
      .attr('stroke', '#3498db')
      .attr('stroke-width', 2);
  };

  const drawEndemicPie = () => {
    const svg = d3.select(endemicPieRef.current);
    svg.selectAll('*').remove();
    
    const width = 400;
    const height = 400;
    const radius = Math.min(width, height) / 2 - 40;
    
    const g = svg.append('g').attr('transform', `translate(${width/2},${height/2})`);
    
    const totalEndemic = d3.sum(data.biodiversity, d => d.endemic);
    const totalThreatened = d3.sum(data.biodiversity, d => d.threatened);
    const totalSpecies = d3.sum(data.biodiversity, d => d.totalSpecies);
    const common = totalSpecies - totalEndemic - totalThreatened;
    
    const pieData = [
      { category: 'Endemic', value: totalEndemic, color: '#2ecc71' },
      { category: 'Threatened', value: totalThreatened, color: '#e74c3c' },
      { category: 'Common', value: common, color: '#95a5a6' }
    ];
    
    const pie = d3.pie().value(d => d.value);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);
    
    const arcs = g.selectAll('.arc')
      .data(pie(pieData))
      .enter().append('g')
      .attr('class', 'arc');
    
    arcs.append('path')
      .attr('d', arc)
      .attr('fill', d => d.data.color)
      .on('mouseover', (event, d) => {
        showTooltip(`${d.data.category}: ${d.data.value} species (${(d.data.value/totalSpecies*100).toFixed(1)}%)`, event);
      })
      .on('mouseout', hideTooltip);
    
    arcs.append('text')
      .attr('transform', d => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .style('font-size', '12px')
      .text(d => d.data.category);
  };

  // CORAL HEALTH CHARTS
  const drawCoralStacked = () => {
    const svg = d3.select(coralStackedRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 60, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const keys = ['live', 'bleached', 'dead'];
    const colors = ['#2ecc71', '#f39c12', '#e74c3c'];
    
    const xScale = d3.scaleBand()
      .domain(data.coralHealth.map(d => d.site))
      .range([0, width])
      .padding(0.1);
    
    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([height, 0]);
    
    const stack = d3.stack().keys(keys);
    const stackedData = stack(data.coralHealth);
    
    stackedData.forEach((layer, i) => {
      g.selectAll(`.layer-${i}`)
        .data(layer)
        .enter().append('rect')
        .attr('x', d => xScale(d.data.site))
        .attr('y', d => yScale(d[1]))
        .attr('height', d => yScale(d[0]) - yScale(d[1]))
        .attr('width', xScale.bandwidth())
        .attr('fill', colors[i])
        .on('mouseover', (event, d) => {
          const value = d[1] - d[0];
          showTooltip(`${d.data.site}<br/>${keys[i]}: ${value.toFixed(1)}%`, event);
        })
        .on('mouseout', hideTooltip);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Legend
    const legend = g.append('g').attr('transform', `translate(${width + 20}, 20)`);
    keys.forEach((key, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 25})`);
      legendRow.append('rect').attr('width', 15).attr('height', 15).attr('fill', colors[i]);
      legendRow.append('text').attr('x', 20).attr('y', 12).style('font-size', '12px').text(key);
    });
  };

  const drawReefCondition = () => {
    const svg = d3.select(reefConditionRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.coralHealth, d => d.humanImpact))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.coralHealth, d => d.live))
      .range([height, 0]);
    
    g.selectAll('.dot')
      .data(data.coralHealth)
      .enter().append('circle')
      .attr('cx', d => xScale(d.humanImpact))
      .attr('cy', d => yScale(d.live))
      .attr('r', 6)
      .attr('fill', '#16a085')
      .attr('opacity', 0.7)
      .on('mouseover', (event, d) => {
        showTooltip(`${d.site}<br/>Human Impact: ${d.humanImpact}<br/>Live Coral: ${d.live}%`, event);
      })
      .on('mouseout', hideTooltip);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
  };

  // MOLECULAR PLOTS
  const drawVolcanoPlot = () => {
    const svg = d3.select(volcanoPlotRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 20, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.geneExpression, d => d.foldChange))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.geneExpression, d => -Math.log10(d.pValue)))
      .range([height, 0]);
    
    g.selectAll('.dot')
      .data(data.geneExpression)
      .enter().append('circle')
      .attr('cx', d => xScale(d.foldChange))
      .attr('cy', d => yScale(-Math.log10(d.pValue)))
      .attr('r', 6)
      .attr('fill', d => d.pValue < 0.01 ? '#e74c3c' : '#95a5a6')
      .attr('opacity', 0.8)
      .on('mouseover', (event, d) => {
        showTooltip(`${d.gene}<br/>Fold Change: ${d.foldChange}<br/>P-value: ${d.pValue}<br/>Condition: ${d.condition}`, event);
      })
      .on('mouseout', hideTooltip);
    
    // Add significance line
    g.append('line')
      .attr('x1', 0).attr('x2', width)
      .attr('y1', yScale(-Math.log10(0.05))).attr('y2', yScale(-Math.log10(0.05)))
      .attr('stroke', '#e74c3c')
      .attr('stroke-dasharray', '5,5')
      .attr('opacity', 0.7);
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Labels
    g.append('text')
      .attr('x', width / 2).attr('y', height + 40)
      .style('text-anchor', 'middle')
      .text('Fold Change (log2)');
    
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left).attr('x', 0 - (height / 2))
      .attr('dy', '1em').style('text-anchor', 'middle')
      .text('-log10(p-value)');
  };

  const drawLengthWeightRegression = () => {
    const svg = d3.select(lengthWeightRegressionRef.current);
    svg.selectAll('*').remove();
    
    const margin = { top: 20, right: 100, bottom: 50, left: 60 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.bottom - margin.top;
    
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.length))
      .range([0, width]);
    
    const yScale = d3.scaleLinear()
      .domain(d3.extent(data.fishMorpho, d => d.weight))
      .range([height, 0]);
    
    const colorScale = d3.scaleOrdinal(d3.schemeCategory10);
    const species = [...new Set(data.fishMorpho.map(d => d.species))];
    
    // Draw points
    g.selectAll('.dot')
      .data(data.fishMorpho)
      .enter().append('circle')
      .attr('cx', d => xScale(d.length))
      .attr('cy', d => yScale(d.weight))
      .attr('r', 3)
      .attr('fill', d => colorScale(d.species))
      .attr('opacity', 0.6);
    
    // Draw regression lines for each species
    species.forEach(sp => {
      const speciesData = data.fishMorpho.filter(d => d.species === sp);
      const regression = leastSquares(
        speciesData.map(d => d.length),
        speciesData.map(d => d.weight)
      );
      
      const x1 = d3.min(speciesData, d => d.length);
      const x2 = d3.max(speciesData, d => d.length);
      const y1 = regression.slope * x1 + regression.intercept;
      const y2 = regression.slope * x2 + regression.intercept;
      
      g.append('line')
        .attr('x1', xScale(x1)).attr('y1', yScale(y1))
        .attr('x2', xScale(x2)).attr('y2', yScale(y2))
        .attr('stroke', colorScale(sp))
        .attr('stroke-width', 2)
        .attr('opacity', 0.8);
      
      // Add R² text
      g.append('text')
        .attr('x', xScale(x2) - 50)
        .attr('y', yScale(y2) - 10)
        .style('font-size', '10px')
        .style('fill', colorScale(sp))
        .text(`${sp}: R² = ${regression.rSquare.toFixed(2)}`);
    });
    
    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale));
    g.append('g').call(d3.axisLeft(yScale));
    
    // Labels
    g.append('text')
      .attr('x', width / 2).attr('y', height + 40)
      .style('text-anchor', 'middle').text('Length (cm)');
    
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left).attr('x', 0 - (height / 2))
      .attr('dy', '1em').style('text-anchor', 'middle').text('Weight (g)');
  };

  const tabs = [
    { id: 'timeSeries', name: 'Time Series', icon: '📈' },
    { id: 'barCharts', name: 'Bar Charts', icon: '📊' },
    { id: 'scatterPlots', name: 'Scatter Plots', icon: '🔵' },
    { id: 'distributions', name: 'Distributions', icon: '📦' },
    { id: 'stackedCharts', name: 'Stacked Charts', icon: '📶' },
    { id: 'biodiversity', name: 'Biodiversity', icon: '🌿' },
    { id: 'coral', name: 'Coral Health', icon: '🪸' },
    { id: 'molecular', name: 'Molecular Data', icon: '🧬' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🌊 Marine Data Visualization Dashboard
        </h1>
        <p className="text-gray-600 text-lg">
          Comprehensive visualization suite for oceanographic, fisheries, and biodiversity data
        </p>
      </div>
      
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
              activeTab === tab.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {/* Chart Containers */}
      <div className="space-y-8">
        {activeTab === 'timeSeries' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🌡️ Ocean Parameters Over Time
              </h3>
              <svg ref={oceanParamsRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🎣 CPUE Trends by Species
              </h3>
              <svg ref={cpueRef} width="600" height="250" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🪸 Coral Bleaching vs Thermal Stress
              </h3>
              <svg ref={coralBleachingRef} width="600" height="250" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'barCharts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🐟 Species-wise Catch Weight
              </h3>
              <svg ref={speciesCatchRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                📊 Dominant vs Rare Species
              </h3>
              <svg ref={dominantSpeciesRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'scatterPlots' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                📏 Fish Length vs Weight (Taxonomy)
              </h3>
              <svg ref={morphoScatterRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🔬 Otolith Length vs Fish Age
              </h3>
              <svg ref={otolithAgeRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🌡️ Temperature vs Catch Weight Correlation
              </h3>
              <svg ref={tempCatchRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'distributions' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🟢 Chlorophyll Distribution Across Sites
              </h3>
              <svg ref={chlorophyllBoxRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🎣 Fish Catch Variability by Method (Violin Plot)
              </h3>
              <svg ref={catchVariabilityRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'stackedCharts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🐠 Species Composition Over Time
              </h3>
              <svg ref={speciesCompositionRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🦠 Phytoplankton Cell Size Distribution
              </h3>
              <svg ref={phytoplanktonRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'biodiversity' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 flex justify-center">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800 text-center">
                  🌿 Shannon/Simpson Index Radar Chart
                </h3>
                <svg ref={biodiversityRadarRef} width="400" height="400" className="w-full h-auto max-w-md"></svg>
                <div className="mt-4 flex justify-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 opacity-70"></div>
                    <span className="text-sm">Shannon Index</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 opacity-70"></div>
                    <span className="text-sm">Simpson Index (×4)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 flex justify-center">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800 text-center">
                  🦋 Endemic vs Threatened Species
                </h3>
                <svg ref={endemicPieRef} width="400" height="400" className="w-full h-auto max-w-md"></svg>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'coral' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🪸 Live/Bleached/Dead Coral Status
              </h3>
              <svg ref={coralStackedRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🌊 Human Impact vs Reef Condition
              </h3>
              <svg ref={reefConditionRef} width="600" height="300" className="w-full h-auto"></svg>
            </div>
          </div>
        )}

        {activeTab === 'molecular' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                🌋 Volcano Plot (Gene Expression)
              </h3>
              <svg ref={volcanoPlotRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                📐 Length-Weight Regression by Species
              </h3>
              <svg ref={lengthWeightRegressionRef} width="600" height="400" className="w-full h-auto"></svg>
            </div>
          </div>
        )}
      </div>

      {/* Feature Summary */}
      <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">📋 Dashboard Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">📈 Time Series</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Ocean parameter trends</li>
              <li>• CPUE analysis</li>
              <li>• Coral bleaching patterns</li>
            </ul>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">📊 Bar Charts</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Species catch weights</li>
              <li>• Dominant vs rare species</li>
              <li>• Fishing method comparison</li>
            </ul>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">🔵 Scatter Plots</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Morphometric analysis</li>
              <li>• Age-length relationships</li>
              <li>• Correlation studies</li>
            </ul>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="font-semibold text-orange-800 mb-2">📦 Distributions</h4>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Box plots</li>
              <li>• Violin plots</li>
              <li>• Statistical distributions</li>
            </ul>
          </div>
          <div className="p-4 bg-indigo-50 rounded-lg">
            <h4 className="font-semibold text-indigo-800 mb-2">📶 Stacked Charts</h4>
            <ul className="text-sm text-indigo-700 space-y-1">
              <li>• Species composition</li>
              <li>• Phytoplankton distribution</li>
              <li>• Temporal changes</li>
            </ul>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">🌿 Biodiversity</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Diversity indices</li>
              <li>• Radar charts</li>
              <li>• Conservation status</li>
            </ul>
          </div>
          <div className="p-4 bg-red-50 rounded-lg">
            <h4 className="font-semibold text-red-800 mb-2">🪸 Coral Health</h4>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Health monitoring</li>
              <li>• Human impact analysis</li>
              <li>• Stacked bar charts</li>
            </ul>
          </div>
          <div className="p-4 bg-cyan-50 rounded-lg">
            <h4 className="font-semibold text-cyan-800 mb-2">🧬 Molecular Data</h4>
            <ul className="text-sm text-cyan-700 space-y-1">
              <li>• Gene expression</li>
              <li>• Volcano plots</li>
              <li>• Regression analysis</li>
            </ul>
          </div>
        </div>
      </div>

      

      {/* Tooltip */}
      <div
        ref={tooltipRef}
        className="fixed pointer-events-none bg-white border border-gray-300 rounded-lg p-3 shadow-lg text-sm z-50"
        style={{ display: 'none' }}
      ></div>
    </div>
  );
};

export default MarineVizDashboard;