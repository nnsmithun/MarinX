"use client"
import React, { useEffect } from 'react'
import Image from "next/image";
import Logo from "@/public/logo.png";
const Landing = () => {
  useEffect(() => {
    // Initialize GSAP animations when component mounts
    const initAnimations = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      
      gsap.registerPlugin(ScrollTrigger)

      // Hero section animations
      gsap.fromTo('.hero-title', 
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
      
      gsap.fromTo('.hero-subtitle', 
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
      )
      
      gsap.fromTo('.hero-buttons', 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' }
      )

      // Floating elements animation
      gsap.to('.floating-1', {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
      
      gsap.to('.floating-2', {
        y: 15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
      })

      // About section animation
      gsap.fromTo('.about-content', 
        { opacity: 0, x: -100 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      gsap.fromTo('.about-visual', 
        { opacity: 0, x: 100 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Challenge cards animation
      gsap.fromTo('.challenge-card', 
        { opacity: 0, y: 80 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.challenge-section',
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Solution features animation
      gsap.fromTo('.solution-card', 
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.solution-section',
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Impact section animation
      gsap.fromTo('.impact-card', 
        { opacity: 0, y: 60 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.impact-section',
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Parallax background elements
      gsap.to('.parallax-bg', {
        y: -100,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }

    initAnimations()
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-hidden relative">
      {/* Parallax Background Elements */}
      <div className="parallax-bg fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl floating-1"></div>
        <div className="absolute top-60 right-20 w-80 h-80 bg-amber-500/8 rounded-full blur-3xl floating-2"></div>
        <div className="absolute bottom-40 left-1/3 w-72 h-72 bg-purple-600/8 rounded-full blur-3xl floating-1"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 lg:px-8 z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-slate-900 to-purple-800/20"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            {/* Main Heading */}
            <h1 className="hero-title text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                AI-Driven
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Marine Intelligence
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-xl md:text-2xl text-slate-200 mb-12 max-w-4xl mx-auto leading-relaxed">
              Unifying India&apos;s oceanographic, fisheries, and molecular biodiversity data 
              into a single intelligent platform for sustainable marine ecosystem management
            </p>

            {/* CTA Buttons */}
           
          </div>
        </div>
      </section>

      {/* About CMLRE Section */}
      <section className="about-section relative py-24 px-6 lg:px-8 bg-gradient-to-r from-indigo-900/20 to-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="about-content">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                About CMLRE
              </h2>
              <p className="text-lg text-slate-200 mb-6 leading-relaxed">
                The Centre for Marine Living Resources and Ecology (CMLRE), Kochi, operates under the Ministry of Earth Sciences 
                as India&apos;s premier institution for ocean development activities, focusing on mapping, assessing, and managing 
                marine living resources in the Indian Exclusive Economic Zone.
              </p>
              <p className="text-lg text-slate-200 leading-relaxed">
                Our Marine Living Resources Programme supports ecosystem-based research and monitoring, driving sustainable 
                utilization through scientific surveys, environmental studies, and data-driven ecosystem modeling.
              </p>
              <div className="mt-8 flex items-center space-x-4">
                <div className="w-12 h-1 bg-gradient-to-r from-indigo-400 to-amber-400 rounded-full"></div>
                <span className="text-amber-400 font-semibold">Ministry of Earth Sciences</span>
              </div>
            </div>
            <div className="about-visual relative">
              <div className="aspect-square bg-gradient-to-br from-indigo-800/30 to-amber-600/20 rounded-3xl p-8 backdrop-blur-sm border-2 border-indigo-500/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-amber-500/5"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-indigo-600/10 to-amber-600/10 rounded-2xl flex items-center justify-center border border-amber-400/20">
                  <div className="text-center">
                
                    <div className="text-7xl mb-6 filter drop-shadow-lg"></div>
                    <h3 className="text-3xl font-bold text-amber-400 mb-3">Marine Excellence</h3>
                    <p className="text-slate-200 text-lg">Advancing India&apos;s Blue Economy</p>
                    <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                      <div className="bg-indigo-800/30 rounded-xl p-3 border border-indigo-500/20">
                        <div className="text-2xl font-bold text-indigo-400">7,517</div>
                        <div className="text-xs text-slate-300">Coastline KM</div>
                      </div>
                      <div className="bg-amber-800/30 rounded-xl p-3 border border-amber-500/20">
                        <div className="text-2xl font-bold text-amber-400">2.02M</div>
                        <div className="text-xs text-slate-300">EEZ Km²</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="challenge-section relative py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              The Challenge
            </h2>
            <p className="text-xl text-slate-200 max-w-4xl mx-auto leading-relaxed">
              India&apos;s marine datasets are vast, complex, and fragmented across isolated systems, 
              creating barriers to integrated analysis and real-time decision-making.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Challenge 1 */}
            <div className="challenge-card group relative p-8 bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent rounded-3xl"></div>
              <div className="relative">
                <div className="text-5xl mb-6 filter drop-shadow-lg"></div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">Data Silos</h3>
                <p className="text-slate-200 leading-relaxed">
                  Diverse datasets spanning oceanography, fisheries, taxonomy, and molecular biology 
                  exist in disconnected systems, preventing holistic analysis.
                </p>
                <div className="mt-6 w-full h-1 bg-gradient-to-r from-indigo-500/20 to-amber-500/20 rounded-full">
                  <div className="h-full w-3/4 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="challenge-card group relative p-8 bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent rounded-3xl"></div>
              <div className="relative">
                <div className="text-5xl mb-6 filter drop-shadow-lg"></div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">Integration Bottlenecks</h3>
                <p className="text-slate-200 leading-relaxed">
                  Cross-domain integration and real-time visualization remain nearly impossible, 
                  hindering scientific research and policy decisions.
                </p>
                <div className="mt-6 w-full h-1 bg-gradient-to-r from-indigo-500/20 to-amber-500/20 rounded-full">
                  <div className="h-full w-2/3 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="challenge-card group relative p-8 bg-gradient-to-br from-slate-800/40 to-indigo-900/20 rounded-3xl border-2 border-indigo-600/20 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent rounded-3xl"></div>
              <div className="relative">
                <div className="text-5xl mb-6 filter drop-shadow-lg"></div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">Complex Analytics</h3>
                <p className="text-slate-200 leading-relaxed">
                  Advanced analytics for species identification, biodiversity assessment, 
                  and ecosystem modeling require sophisticated AI-driven approaches.
                </p>
                <div className="mt-6 w-full h-1 bg-gradient-to-r from-indigo-500/20 to-amber-500/20 rounded-full">
                  <div className="h-full w-5/6 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="solution-section relative py-24 px-6 lg:px-8 bg-gradient-to-br from-indigo-900/15 to-purple-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-amber-400 to-indigo-400 bg-clip-text text-transparent">
              Our AI Solution
            </h2>
            <p className="text-xl text-slate-200 max-w-4xl mx-auto leading-relaxed">
              A unified, intelligent platform that integrates heterogeneous marine datasets 
              with advanced AI capabilities for comprehensive ecosystem analysis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="solution-card text-center p-8 bg-gradient-to-br from-indigo-800/20 to-slate-800/30 rounded-3xl border-2 border-amber-500/20 hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20 group">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-400">AI Integration</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Automated data ingestion, standardization, and metadata tagging using international formats
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="solution-card text-center p-8 bg-gradient-to-br from-indigo-800/20 to-slate-800/30 rounded-3xl border-2 border-amber-500/20 hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20 group">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-400">Cross-Analysis</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Correlation analysis studying how ocean parameters influence biodiversity and ecosystem health
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="solution-card text-center p-8 bg-gradient-to-br from-indigo-800/20 to-slate-800/30 rounded-3xl border-2 border-amber-500/20 hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20 group">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-400">Visualization</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Interactive modules for otolith morphology, taxonomic classification, and species identification
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="solution-card text-center p-8 bg-gradient-to-br from-indigo-800/20 to-slate-800/30 rounded-3xl border-2 border-amber-500/20 hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20 group">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg"></div>
              <h3 className="text-xl font-bold mb-4 text-amber-400">eDNA Analysis</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Advanced molecular and environmental DNA storage, retrieval, and species matching capabilities
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section relative py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            National Impact
          </h2>
          <p className="text-xl text-slate-200 mb-16 max-w-4xl mx-auto leading-relaxed">
            This platform will serve as India&apos;s national marine data backbone, empowering scientific communities 
            with next-generation tools for holistic marine ecosystem assessment.
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="impact-card text-center group">
              <div className="text-7xl mb-6 bg-gradient-to-br from-indigo-400 to-amber-400 bg-clip-text text-transparent font-bold group-hover:scale-110 transition-transform duration-300"></div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Blue Economy</h3>
              <p className="text-slate-200 leading-relaxed">
                Supporting sustainable fisheries and conservation planning through integrated data insights
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>

            <div className="impact-card text-center group">
              <div className="text-7xl mb-6 bg-gradient-to-br from-indigo-400 to-amber-400 bg-clip-text text-transparent font-bold group-hover:scale-110 transition-transform duration-300"></div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Real-time Decisions</h3>
              <p className="text-slate-200 leading-relaxed">
                Enhancing decision-making capabilities for marine scientists, conservationists, and policymakers
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>

            <div className="impact-card text-center group">
              <div className="text-7xl mb-6 bg-gradient-to-br from-indigo-400 to-amber-400 bg-clip-text text-transparent font-bold group-hover:scale-110 transition-transform duration-300"></div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Research Excellence</h3>
              <p className="text-slate-200 leading-relaxed">
                Improving efficiency of marine biodiversity research with cutting-edge analytical capabilities
              </p>
              <div className="mt-6 flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

    
    </div>
  )
}

export default Landing