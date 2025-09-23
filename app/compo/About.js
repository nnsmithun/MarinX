import React from 'react';
import Image from 'next/image';
import grp from "@/public/group.jpg"
import mith from "@/public/MITH.jpg"
import mry from "@/public/Mry.jpg"
import rgs from "@/public/RGS.jpg"
import kd from "@/public/KD2.jpg"
import ktg from "@/public/ktg.jpg"
import sh from "@/public/sh.jpg"

const About = () => {
  const teamMembers = [
    {
      name: "N Mithun",
      specialization: "Full Stack Developer and Machine Learning Enthusiast",
      image: mith
    },
    {
      name: "Rahul Guggilla",
      specialization: "Full Stack Developer and Machine Learning Enthusiast",
      image: rgs
    },
    {
      name: "Mouriya",
      specialization: "Design and Frontend Development",
      image: mry
    },
    {
      name: "Kruthika D",
      specialization: "Team Lead and Full Stack Developer ",
      image: kd
    },
    {
      name: "Kowshik TG",
      specialization: "Design and Frontend Development",
      image: ktg
    },
    {
      name: "Sumanth Hegde",
      specialization: "Trader ",
      image: sh
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20">
      {/* Hero Section with Team Photo */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-8">
            Meet Our Team
          </h1>
          
          {/* Team Group Photo */}
          <div className="relative inline-block mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-amber-600 rounded-3xl blur-lg opacity-20"></div>
            <Image
              src={grp}
              alt="AquaVedha Team"
              width={800}
              height={450}
              className="relative rounded-3xl shadow-2xl border border-indigo-700/50"
              priority
            />
          </div>
        </div>

        {/* About Team Container */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-3xl p-8 mb-16 border border-indigo-700/30">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            About <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">AquaVedha</span>
          </h2>
          <div className="text-slate-200 text-lg leading-relaxed space-y-4">
            <p>
              AquaVedha represents the convergence of cutting-edge technology and marine science expertise. Our multidisciplinary team combines decades of experience in oceanography, data science, artificial intelligence, and software development to create innovative solutions for marine intelligence and environmental monitoring.
            </p>
            <p>
              Founded with the vision of revolutionizing how we understand and protect our oceans, our team brings together researchers, engineers, and designers who share a passion for marine conservation and technological innovation. We leverage advanced analytics, machine learning, and real-time data processing to provide unprecedented insights into marine ecosystems and vessel activities.
            </p>
            <p>
              Our platform serves researchers, environmentalists, policy makers, and marine industry professionals by transforming complex oceanographic data into actionable intelligence. Through collaborative research and innovative technology, we are working towards a more sustainable and informed approach to marine resource management.
            </p>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="group bg-slate-800/60 backdrop-blur-md rounded-2xl p-6 border border-indigo-700/30 hover:border-amber-500/50 transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-amber-600 rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <Image
                  src={member.image}
                  alt={member.name}
                  width={200}
                  height={200}
                  className="relative w-full h-48 object-cover rounded-2xl border border-indigo-700/50"
                />
              </div>

              {/* Member Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-slate-300 font-medium">
                  {member.specialization}
                </p>

                {/* Decorative Line */}
                <div className="mt-4 mx-auto w-16 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

       
      </div>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default About;