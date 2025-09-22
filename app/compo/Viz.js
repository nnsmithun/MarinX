"use client"; 

import React from 'react'
import * as d3 from 'd3'

// import JSON directly (adjust path if needed)
import json from '@/public/marine_sample_datasets.json'

const Viz = () => {
  const ctdRef = React.useRef(null)
  const fishRef = React.useRef(null)
  const taxRef = React.useRef(null)
  const tooltipRef = React.useRef(null)

  React.useEffect(() => {
    // parse datasets safely
    const ctd = json?.datasets?.["1_oceanographic_data"]?.data || []
    const fish = json?.datasets?.["2_fisheries_data"]?.data || []
    const tax = json?.datasets?.["3_taxonomy_data"]?.data || []

    console.log("CTD length:", ctd.length)
    console.log("Fisheries length:", fish.length)
    console.log("Taxonomy length:", tax.length)

    drawCTD(ctd, ctdRef.current, tooltipRef.current)
    drawFishBar(fish, fishRef.current, tooltipRef.current)
    drawTaxScatter(tax, taxRef.current, tooltipRef.current)
  }, [])

  /* --- tooltip helpers --- */
  const showTooltip = (tooltipEl, html, event) => {
    if (!tooltipEl) return
    tooltipEl.style.display = 'block'
    tooltipEl.innerHTML = html
    moveTooltip(tooltipEl, event)
  }
  const hideTooltip = (tooltipEl) => {
    if (!tooltipEl) return
    tooltipEl.style.display = 'none'
  }
  const moveTooltip = (tooltipEl, event) => {
    if (!tooltipEl || !event) return
    const pageX = event.pageX || (event.touches?.[0]?.pageX) || 0
    const pageY = event.pageY || (event.touches?.[0]?.pageY) || 0
    tooltipEl.style.left = pageX + 12 + 'px'
    tooltipEl.style.top = pageY + 12 + 'px'
  }

  /* --- Chart 1: CTD scatter --- */
  function drawCTD(data, svgEl, tooltipEl) {
    if (!svgEl) return
    const margin = { top: 40, right: 30, bottom: 60, left: 70 }
    const width = 520
    const height = 360

    d3.select(svgEl).selectAll('*').remove()
    const svg = d3.select(svgEl).attr('viewBox', `0 0 ${width} ${height}`)

    // Add background gradient
    const defs = svg.append('defs')
    const gradient = defs.append('linearGradient')
      .attr('id', 'chartBg1')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '100%').attr('y2', '100%')
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#1e293b')
      .attr('stop-opacity', 0.9)
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#334155')
      .attr('stop-opacity', 0.7)

    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#chartBg1)')
      .attr('rx', 16)

    if (!data.length) {
      svg.append('text')
        .attr('x', width/2)
        .attr('y', height/2)
        .attr('text-anchor','middle')
        .attr('fill', '#f1f5f9')
        .style('font-size', '16px')
        .text('No CTD data')
      return
    }

    const x = d3.scaleLinear()
      .domain(d3.extent(data, d => +d.longitude))
      .range([margin.left, width - margin.right])
    const y = d3.scaleLinear()
      .domain(d3.extent(data, d => +d.latitude))
      .range([height - margin.bottom, margin.top])

    const tempDomain = d3.extent(data, d => +d.temperature_celsius)
    const color = d3.scaleSequential(tempDomain, d3.interpolateTurbo)

    const chlDomain = d3.extent(data, d => +(d.chlorophyll_a_mg_m3 || 0))
    const r = d3.scaleSqrt().domain(chlDomain).range([4, 14])

    // X axis
    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(6))
      .selectAll('text')
      .attr('fill', '#f1f5f9')
      .style('font-size', '12px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Y axis
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y).ticks(6))
      .selectAll('text')
      .attr('fill', '#f1f5f9')
      .style('font-size', '12px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Title
    svg.append('text')
      .attr('x', width/2)
      .attr('y', 25)
      .attr('text-anchor','middle')
      .attr('fill', '#fbbf24')
      .style('font-weight','600')
      .style('font-size', '18px')
      .text('Oceanographic Data: Temperature Distribution')

    // X axis label
    svg.append('text')
      .attr('x', width/2)
      .attr('y', height - 10)
      .attr('text-anchor','middle')
      .attr('fill', '#cbd5e1')
      .style('font-size', '12px')
      .text('Longitude')

    // Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height/2)
      .attr('y', 20)
      .attr('text-anchor','middle')
      .attr('fill', '#cbd5e1')
      .style('font-size', '12px')
      .text('Latitude')

    svg.selectAll('.data-circle')
      .data(data)
      .join('circle')
      .attr('class', 'data-circle')
      .attr('cx', d => x(+d.longitude))
      .attr('cy', d => y(+d.latitude))
      .attr('r', d => r(+d.chlorophyll_a_mg_m3 || 0))
      .attr('fill', d => color(+d.temperature_celsius))
      .attr('stroke', '#1e293b')
      .attr('stroke-width', 2)
      .attr('opacity', 0.9)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this).attr('stroke', '#fbbf24').attr('stroke-width', 3)
        const html = `
          <div style="color: #1e293b;">
            <b style="color: #6366f1;">${d.station_name || d.id}</b><br/>
            <span style="color: #dc2626;">Temperature: ${d.temperature_celsius}°C</span><br/>
            <span style="color: #059669;">Chlorophyll: ${d.chlorophyll_a_mg_m3} mg/m³</span>
          </div>
        `
        showTooltip(tooltipEl, html, event)
      })
      .on('mousemove', (event) => moveTooltip(tooltipEl, event))
      .on('mouseout', function() {
        d3.select(this).attr('stroke', '#1e293b').attr('stroke-width', 2)
        hideTooltip(tooltipEl)
      })
  }

  /* --- Chart 2: Fisheries bar --- */
  function drawFishBar(data, svgEl, tooltipEl) {
    if (!svgEl) return
    const margin = { top: 40, right: 30, bottom: 100, left: 80 }
    const width = 520
    const height = 360

    d3.select(svgEl).selectAll('*').remove()
    const svg = d3.select(svgEl).attr('viewBox', `0 0 ${width} ${height}`)

    // Add background gradient
    const defs = svg.append('defs')
    const gradient = defs.append('linearGradient')
      .attr('id', 'chartBg2')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '100%').attr('y2', '100%')
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#312e81')
      .attr('stop-opacity', 0.9)
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#1e293b')
      .attr('stop-opacity', 0.7)

    // Bar gradient
    const barGradient = defs.append('linearGradient')
      .attr('id', 'barGradient')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '0%').attr('y2', '100%')
    
    barGradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#6366f1')
    
    barGradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#3730a3')

    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#chartBg2)')
      .attr('rx', 16)

    if (!data.length) {
      svg.append('text')
        .attr('x', width/2)
        .attr('y', height/2)
        .attr('text-anchor','middle')
        .attr('fill', '#f1f5f9')
        .style('font-size', '16px')
        .text('No Fisheries data')
      return
    }

    const agg = Array.from(
      d3.rollups(
        data,
        v => d3.sum(v, d => +d.catch_weight_kg || 0),
        d => d.species_common || 'Unknown'
      ),
      ([species, total]) => ({ species, total })
    ).sort((a, b) => b.total - a.total).slice(0, 8) // Top 8 species

    const x = d3.scaleBand().domain(agg.map(d => d.species)).range([margin.left, width - margin.right]).padding(0.3)
    const y = d3.scaleLinear().domain([0, d3.max(agg, d => d.total) || 1]).nice().range([height - margin.bottom, margin.top])

    // X axis
    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform","rotate(-45)")
      .style("text-anchor","end")
      .attr('fill', '#f1f5f9')
      .style('font-size', '11px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Y axis
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y))
      .selectAll('text')
      .attr('fill', '#f1f5f9')
      .style('font-size', '12px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Title
    svg.append('text')
      .attr('x', width/2)
      .attr('y', 25)
      .attr('text-anchor','middle')
      .attr('fill', '#fbbf24')
      .style('font-weight','600')
      .style('font-size', '18px')
      .text('Fisheries: Catch Weight by Species')

    // Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height/2)
      .attr('y', 20)
      .attr('text-anchor','middle')
      .attr('fill', '#cbd5e1')
      .style('font-size', '12px')
      .text('Catch Weight (kg)')

    svg.selectAll('.data-bar')
      .data(agg)
      .join('rect')
      .attr('class', 'data-bar')
      .attr('x', d => x(d.species))
      .attr('y', d => y(d.total))
      .attr('height', d => height - margin.bottom - y(d.total))
      .attr('width', x.bandwidth())
      .attr('fill', 'url(#barGradient)')
      .attr('stroke', '#fbbf24')
      .attr('stroke-width', 1)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this).attr('stroke-width', 3).attr('opacity', 0.8)
        const html = `
          <div style="color: #1e293b;">
            <b style="color: #6366f1;">${d.species}</b><br/>
            <span style="color: #059669;">Total Catch: ${d.total.toFixed(1)} kg</span>
          </div>
        `
        showTooltip(tooltipEl, html, event)
      })
      .on('mousemove', (event) => moveTooltip(tooltipEl, event))
      .on('mouseout', function() {
        d3.select(this).attr('stroke-width', 1).attr('opacity', 1)
        hideTooltip(tooltipEl)
      })
  }

  /* --- Chart 3: Taxonomy scatter --- */
  function drawTaxScatter(data, svgEl, tooltipEl) {
    if (!svgEl) return
    const margin = { top: 40, right: 30, bottom: 60, left: 80 }
    const width = 520
    const height = 360

    d3.select(svgEl).selectAll('*').remove()
    const svg = d3.select(svgEl).attr('viewBox', `0 0 ${width} ${height}`)

    // Add background gradient
    const defs = svg.append('defs')
    const gradient = defs.append('linearGradient')
      .attr('id', 'chartBg3')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '100%').attr('y2', '100%')
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#581c87')
      .attr('stop-opacity', 0.9)
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#1e293b')
      .attr('stop-opacity', 0.7)

    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#chartBg3)')
      .attr('rx', 16)

    if (!data.length) {
      svg.append('text')
        .attr('x', width/2)
        .attr('y', height/2)
        .attr('text-anchor','middle')
        .attr('fill', '#f1f5f9')
        .style('font-size', '16px')
        .text('No Taxonomy data')
      return
    }

    const x = d3.scaleLinear()
      .domain(d3.extent(data, d => +d.length_cm))
      .range([margin.left, width - margin.right])
    const y = d3.scaleLinear()
      .domain(d3.extent(data, d => +d.weight_g))
      .range([height - margin.bottom, margin.top])

    // X axis
    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .attr('fill', '#f1f5f9')
      .style('font-size', '12px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Y axis
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y))
      .selectAll('text')
      .attr('fill', '#f1f5f9')
      .style('font-size', '12px')
    
    svg.select('g:last-of-type')
      .selectAll('path, line')
      .attr('stroke', '#64748b')

    // Title
    svg.append('text')
      .attr('x', width/2)
      .attr('y', 25)
      .attr('text-anchor','middle')
      .attr('fill', '#fbbf24')
      .style('font-weight','600')
      .style('font-size', '18px')
      .text('Taxonomy: Length vs Weight Relationship')

    // X axis label
    svg.append('text')
      .attr('x', width/2)
      .attr('y', height - 10)
      .attr('text-anchor','middle')
      .attr('fill', '#cbd5e1')
      .style('font-size', '12px')
      .text('Length (cm)')

    // Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height/2)
      .attr('y', 20)
      .attr('text-anchor','middle')
      .attr('fill', '#cbd5e1')
      .style('font-size', '12px')
      .text('Weight (g)')

    svg.selectAll('.data-point')
      .data(data)
      .join('circle')
      .attr('class', 'data-point')
      .attr('cx', d => x(+d.length_cm))
      .attr('cy', d => y(+d.weight_g))
      .attr('r', 6)
      .attr('fill', '#a855f7')
      .attr('stroke', '#fbbf24')
      .attr('stroke-width', 2)
      .attr('opacity', 0.9)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this).attr('r', 8).attr('stroke-width', 3)
        const html = `
          <div style="color: #1e293b;">
            <b style="color: #a855f7;">${d.common_name || d.scientific_name}</b><br/>
            <span style="color: #059669;">Length: ${d.length_cm} cm</span><br/>
            <span style="color: #dc2626;">Weight: ${d.weight_g} g</span>
          </div>
        `
        showTooltip(tooltipEl, html, event)
      })
      .on('mousemove', (event) => moveTooltip(tooltipEl, event))
      .on('mouseout', function() {
        d3.select(this).attr('r', 6).attr('stroke-width', 2)
        hideTooltip(tooltipEl)
      })
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Marine Data
          </span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Visualization
          </span>
        </h1>
        <p className="text-xl text-slate-300 text-center max-w-4xl mx-auto leading-relaxed">
          Interactive visualization of oceanographic, fisheries, and taxonomy datasets from India's marine ecosystem
        </p>
      </div>

      {/* Charts Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* Chart containers with themed backgrounds */}
          <div className="bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl p-6 border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
            <svg ref={ctdRef} className="w-full h-80" />
          </div>
          
          <div className="bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl p-6 border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
            <svg ref={fishRef} className="w-full h-80" />
          </div>
          
          <div className="bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl p-6 border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 lg:col-span-2 xl:col-span-1">
            <svg ref={taxRef} className="w-full h-80" />
          </div>
        </div>
      </div>

      {/* Legend Section */}
      <div className="max-w-4xl mx-auto mt-12 p-8 bg-gradient-to-r from-indigo-900/20 to-purple-900/10 rounded-3xl border border-amber-500/20">
        <h3 className="text-2xl font-bold text-amber-400 mb-6 text-center">Visualization Guide</h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div className="text-center">
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-red-500 mx-auto mb-2"></div>
            <h4 className="font-semibold text-indigo-400 mb-2">Oceanographic Data</h4>
            <p className="text-slate-300">Color represents temperature, size shows chlorophyll levels</p>
          </div>
          <div className="text-center">
            <div className="w-4 h-4 bg-gradient-to-b from-indigo-500 to-indigo-800 mx-auto mb-2"></div>
            <h4 className="font-semibold text-indigo-400 mb-2">Fisheries Data</h4>
            <p className="text-slate-300">Bar height shows total catch weight by species</p>
          </div>
          <div className="text-center">
            <div className="w-4 h-4 rounded-full bg-purple-500 border-2 border-amber-400 mx-auto mb-2"></div>
            <h4 className="font-semibold text-indigo-400 mb-2">Taxonomy Data</h4>
            <p className="text-slate-300">Length-weight relationship for marine species</p>
          </div>
        </div>
      </div>

      {/* Enhanced Tooltip */}
      <div ref={tooltipRef} className="fixed pointer-events-none z-50 px-4 py-3 bg-white rounded-lg shadow-xl border-2 border-indigo-500/20 text-sm max-w-xs" style={{
        display: 'none',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.15), 0 0 0 1px rgba(99, 102, 241, 0.1)',
        fontSize: '13px',
        fontWeight: '500'
      }} />
    </div>
  )
}

export default Viz