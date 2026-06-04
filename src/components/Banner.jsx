import React from 'react';
import Image from 'next/image';
import { 
    Magnifier, 
    MapPin, 
    Briefcase, 
    House, 
    PersonMagnifier, 
    Star 
} from '@gravity-ui/icons';

const Banner = () => {
    return (
        <section className="relative bg-black text-white pt-48 pb-32 min-h-screen overflow-hidden flex flex-col items-center">
            {/* Background Globe - Absolute Positioned */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none select-none z-0">
                <div className="relative w-full h-[1400px]">
                    <Image 
                        src="/images/globe.png" 
                        alt="Globe Background" 
                        fill
                        className="object-top object-cover opacity-80 mix-blend-lighten scale-110 md:scale-100"
                        priority
                    />
                    {/* Radial Gradients for Depth and Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-20" />
                    {/* Blue Glow behind globe */}
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#0095FF]/10 blur-[150px] rounded-full" />
                </div>
            </div>

            {/* Content Layer */}
            <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                    <Briefcase className="w-4 h-4 text-[#FF7A00]" />
                    <span className="text-sm font-medium tracking-wide">
                        <span className="text-white">58,660+</span>
                        <span className="text-gray-400 ml-1 uppercase">New Jobs This Month</span>
                    </span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 max-w-4xl">
                    Find Your Dream Job Today
                </h1>

                {/* Subheading */}
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
                    HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
                </p>

                {/* Search Bar */}
                <div className="w-full max-w-4xl bg-[#1B1B1B]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 mb-8 shadow-2xl">
                    <div className="flex-[1.5] flex items-center gap-3 px-4 w-full border-b md:border-b-0 md:border-r border-white/5 py-3 md:py-2">
                        <Magnifier className="w-5 h-5 text-gray-500" />
                        <input 
                            type="text" 
                            placeholder="Job title, skill or company" 
                            className="bg-transparent border-none outline-none text-white placeholder:text-gray-500 w-full text-sm"
                        />
                    </div>
                    <div className="flex-1 flex items-center gap-3 px-4 w-full py-3 md:py-2">
                        <MapPin className="w-5 h-5 text-gray-500" />
                        <input 
                            type="text" 
                            placeholder="Location or Remote" 
                            className="bg-transparent border-none outline-none text-white placeholder:text-gray-500 w-full text-sm"
                        />
                    </div>
                    <button className="w-full md:w-14 h-14 bg-[#0095FF] hover:bg-[#007acc] rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg shadow-[#0095FF]/30">
                        <Magnifier className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Trending */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-32">
                    <span className="text-gray-500 text-sm">Trending Position</span>
                    {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map((tag) => (
                        <button key={tag} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs hover:bg-white/10 transition-colors text-gray-300 backdrop-blur-sm">
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Floating Globe Text - Increased space here */}
                <div className="mb-48 md:mb-64 mt-12">
                    <p className="text-2xl md:text-4xl font-medium text-gray-300 leading-snug drop-shadow-2xl">
                        Assisting over <span className="text-white font-bold underline decoration-[#0095FF]/50 underline-offset-8">15,000 job seekers</span> <br />
                        find their dream positions.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mt-12">
                    {[
                        { icon: <Briefcase className="w-6 h-6" />, val: "50K", label: "Active Jobs" },
                        { icon: <House className="w-6 h-6" />, val: "12K", label: "Companies" },
                        { icon: <PersonMagnifier className="w-6 h-6" />, val: "2M", label: "Job Seekers" },
                        { icon: <Star className="w-6 h-6" />, val: "97%", label: "Satisfaction Rate" },
                    ].map((stat, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-[#0D0D0D]/40 backdrop-blur-xl border border-white/5 flex flex-col items-start text-left hover:border-white/10 transition-all duration-300 group shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-10 group-hover:bg-[#0095FF]/10 transition-colors">
                                <div className="text-gray-400 group-hover:text-[#0095FF] transition-colors">
                                    {stat.icon}
                                </div>
                            </div>
                            <h3 className="text-4xl font-bold mb-2 tracking-tight">{stat.val}</h3>
                            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Banner;