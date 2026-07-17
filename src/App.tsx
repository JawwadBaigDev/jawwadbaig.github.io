/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Printer,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Cpu,
  Layers,
  ShieldCheck,
  ArrowUpRight,
  Camera,
  Trash2,
  Upload
} from "lucide-react";
import { profileData, competencies, highlights, experiences, educationList, publications, environmentTechnologies } from "./data.ts";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "traditional">("dashboard");
  const [selectedCompetency, setSelectedCompetency] = useState<string | null>(null);
  
  // Interactive Profile Photo Upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem("profile_photo");
    } catch {
      return null;
    }
  });
  const [isDragging, setIsDragging] = useState(false);

  const handlePhotoUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setProfilePhoto(result);
      try {
        localStorage.setItem("profile_photo", result);
      } catch (err) {
        console.error("Failed to save profile photo to localStorage: ", err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handlePhotoUpload(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePhotoUpload(e.dataTransfer.files[0]);
    }
  };

  const removePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setProfilePhoto(null);
    try {
      localStorage.removeItem("profile_photo");
    } catch (err) {
      console.error(err);
    }
  };
  
  // Work experience cards - track which are expanded
  const [expandedExperiences, setExpandedExperiences] = useState<Record<string, boolean>>(() => {
    // Expand the first two by default
    return {
      "exp-cabinet-office": true,
      "exp-defra": true
    };
  });

  // Toggle expanded experience cards
  const toggleExpand = (id: string) => {
    setExpandedExperiences(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Expand all experiences
  const expandAll = () => {
    const all: Record<string, boolean> = {};
    experiences.forEach(exp => {
      all[exp.id] = true;
    });
    setExpandedExperiences(all);
  };

  // Collapse all experiences
  const collapseAll = () => {
    setExpandedExperiences({});
  };

  // Filter experiences based on selected competency
  const filteredExperiences = useMemo(() => {
    return experiences.filter(exp => {
      if (!selectedCompetency) return true;

      // Check if selected competency words are found in the experience details
      const competencyKeywords = selectedCompetency
        .toLowerCase()
        .replace(/[&,]/g, "")
        .split(" ");
      
      const matchCompetency = competencyKeywords.some(keyword => {
        if (keyword.length < 3) return false; // skip tiny words like "it", "and"
        return (
          exp.role.toLowerCase().includes(keyword) ||
          exp.employer.toLowerCase().includes(keyword) ||
          exp.bullets.some(b => b.toLowerCase().includes(keyword))
        );
      });

      return matchCompetency;
    });
  }, [selectedCompetency]);

  // Trigger Print using browser print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f3f6f5] flex flex-col antialiased selection:bg-[#176b68] selection:text-white">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-[#1f2d33] text-white border-b border-[#ccd7d5]/20 shadow-md no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6b2430] to-[#176b68] flex items-center justify-center font-display font-bold text-lg text-white shadow-md">
              JB
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wide block">Jawwad Baig, PhD</span>
              <span className="text-[10px] text-[#ccd7d5] tracking-widest uppercase font-semibold">Enterprise IT Delivery Portfolio</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Tab Swappers */}
            <div className="bg-[#1f2d33]/80 p-1 rounded-lg border border-[#ccd7d5]/20 flex">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
                  activeTab === "dashboard"
                    ? "bg-[#176b68] text-white shadow"
                    : "text-[#ccd7d5] hover:text-white"
                }`}
              >
                Interactive Space
              </button>
              <button
                onClick={() => setActiveTab("traditional")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
                  activeTab === "traditional"
                    ? "bg-[#6b2430] text-white shadow"
                    : "text-[#ccd7d5] hover:text-white"
                }`}
              >
                Executive Print CV
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-[#f3f6f5]/10 hover:bg-[#f3f6f5]/25 border border-[#ccd7d5]/10 text-[#ccd7d5] hover:text-white transition-all flex items-center justify-center shadow"
              title="Print CV / Export PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Interactive Dashboard Workspace */}
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              
              {/* Profile Card Header */}
              <div className="bg-white rounded-2xl border border-[#ccd7d5] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
                
                {/* Visual Avatar / Monogram Box */}
                <div className="p-6 sm:p-8 bg-gradient-to-br from-[#1f2d33] to-[#131b1f] text-white md:col-span-4 flex flex-col justify-between relative overflow-hidden">
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ccd7d5_1px,transparent_1px),linear-gradient(to_bottom,#ccd7d5_1px,transparent_1px)] bg-[size:14px_24px]" />
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#176b68]/20 blur-2xl" />
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-[#6b2430]/20 blur-2xl" />

                  <div className="relative z-10 space-y-6">
                    {/* Visual Stamp Placeholder representing PhD and Security Clearance */}
                    <div className="flex justify-between items-start">
                      <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#176b68]/30 border border-[#176b68]/50 text-xs text-[#52ede2] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>BPSS Cleared</span>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white/50">
                        UK
                      </div>
                    </div>

                    <div className="flex flex-col items-center py-4">
                      {/* Executive Monogram Avatar (Interactive Photo Upload) */}
                      <div 
                        className={`relative group cursor-pointer select-none transition-transform duration-300 ${isDragging ? 'scale-105' : 'hover:scale-[1.02]'}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        title="Click or drag and drop to upload your photo"
                      >
                        {/* Interactive Dragging Glow & Shadow */}
                        <div className={`absolute -inset-1.5 rounded-full bg-gradient-to-r from-[#176b68] to-[#6b2430] transition duration-500 blur-md ${isDragging ? 'opacity-100 animate-pulse' : 'opacity-60 group-hover:opacity-100'}`} />
                        
                        <div className={`relative w-28 h-28 rounded-full border-2 shadow-2xl overflow-hidden flex items-center justify-center transition-colors duration-300 ${isDragging ? 'bg-[#176b68] border-[#52ede2]' : 'bg-[#1f2d33] border-[#ccd7d5]'}`}>
                          
                          {profilePhoto ? (
                            <img 
                              src={profilePhoto} 
                              alt="Dr. Jawwad Baig" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            /* Typography monogram representing PhD and Senior executive status */
                            <div className="text-center">
                              <span className="font-display font-extrabold text-3xl tracking-tight bg-gradient-to-r from-white to-[#ccd7d5] bg-clip-text text-transparent block">JB</span>
                              <span className="text-[9px] font-mono tracking-widest text-[#176b68] uppercase font-bold block mt-1">CS PhD</span>
                            </div>
                          )}

                          {/* Hover Overlay containing Camera/Upload prompts */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-2">
                            <Camera className="w-5 h-5 text-[#52ede2] mb-1" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-center">
                              {profilePhoto ? "Change Photo" : "Upload Photo"}
                            </span>
                            <span className="text-[7px] text-[#ccd7d5] mt-0.5 text-center">Drag &amp; Drop here</span>
                          </div>

                        </div>

                        {/* Floating Small Delete Trash button */}
                        {profilePhoto && (
                          <button
                            onClick={removePhoto}
                            className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-[#6b2430] hover:bg-[#4d161f] text-white border border-[#ccd7d5] shadow-md transition-colors"
                            title="Remove Photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Hidden native input */}
                        <input 
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>

                      <div className="text-center mt-4">
                        <h2 className="text-xl font-display font-bold">Jawwad Baig, PhD</h2>
                        <p className="text-xs text-[#ccd7d5] tracking-wide mt-1">British National</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/10 space-y-2 text-xs text-[#ccd7d5]">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-[#176b68]" />
                      <span>United Kingdom</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-3.5 h-3.5 text-[#176b68]" />
                      <a href="mailto:jawwadbaig@gmail.com" className="hover:text-white transition-colors">jawwadbaig@gmail.com</a>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-3.5 h-3.5 text-[#176b68]" />
                      <span>07533 927 618</span>
                    </div>
                  </div>
                </div>

                {/* Profile Pitch & Summary */}
                <div className="p-6 sm:p-8 md:col-span-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-[#6b2430]/10 text-[#6b2430]">
                        Executive CV
                      </span>
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-[#176b68]/10 text-[#176b68]">
                        22+ Years UK Practice
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1f2d33] tracking-tight">
                      Enterprise IT Delivery Leader &amp; IT Planning Analyst
                    </h1>

                    <p className="text-[#52646a] text-sm sm:text-base leading-relaxed">
                      {profileData.summary}
                    </p>
                  </div>

                  {/* Highlights Grid inside Header */}
                  <div className="mt-6 pt-6 border-t border-[#ccd7d5] grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-3 bg-[#f3f6f5] rounded-xl border border-[#ccd7d5]/50 hover:border-[#176b68] transition-colors group">
                      <div className="text-xs font-bold text-[#176b68] flex items-center space-x-1">
                        <span>PhD Level</span>
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xs text-[#52646a] mt-1">Computer Science (AI/NLG)</div>
                    </div>
                    <div className="p-3 bg-[#f3f6f5] rounded-xl border border-[#ccd7d5]/50 hover:border-[#176b68] transition-colors group">
                      <div className="text-xs font-bold text-[#176b68] flex items-center space-x-1">
                        <span>150k+ Buyers</span>
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xs text-[#52646a] mt-1">GOV.UK Live Find a Tender</div>
                    </div>
                    <div className="p-3 bg-[#f3f6f5] rounded-xl border border-[#ccd7d5]/50 hover:border-[#176b68] transition-colors group">
                      <div className="text-xs font-bold text-[#176b68] flex items-center space-x-1">
                        <span>Compliance</span>
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xs text-[#52646a] mt-1">GDS, WCAG &amp; ITIL Standards</div>
                    </div>
                    <div className="p-3 bg-[#f3f6f5] rounded-xl border border-[#ccd7d5]/50 hover:border-[#176b68] transition-colors group">
                      <div className="text-xs font-bold text-[#176b68] flex items-center space-x-1">
                        <span>Enterprise scale</span>
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xs text-[#52646a] mt-1">Centrica, ASDA, British Gas</div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bento Outcomes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3 }}
                    className="bg-white p-5 rounded-xl border border-[#ccd7d5] border-t-4 border-t-[#6b2430] flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-[#6b2430]/10 flex items-center justify-center text-[#6b2430]">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <h3 className="font-display font-bold text-sm text-[#1f2d33]">{h.title}</h3>
                      <p className="text-xs text-[#52646a] leading-relaxed">{h.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Dual Panel Layout: Chatbot & Competencies left, Timeline right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Side: Interactivity controls & AI chat */}
                <div className="space-y-6 lg:col-span-4">
                  


                  {/* Core Competencies Interactive Filtering Section */}
                  <div className="bg-white p-5 rounded-xl border border-[#ccd7d5] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display font-bold text-sm text-[#1f2d33] flex items-center space-x-1.5">
                        <Cpu className="w-4 h-4 text-[#176b68]" />
                        <span>Core Competencies</span>
                      </h3>
                      {selectedCompetency && (
                        <button
                          onClick={() => setSelectedCompetency(null)}
                          className="text-[10px] text-[#6b2430] hover:underline font-semibold"
                        >
                          Clear Filter
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-[#52646a] mb-3 leading-relaxed">
                      Click any core capability below to highlight and filter corresponding milestones:
                    </p>

                    <div className="space-y-2">
                      {competencies.map((comp, idx) => {
                        const isSelected = selectedCompetency === comp.category;
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              if (isSelected) {
                                setSelectedCompetency(null);
                              } else {
                                setSelectedCompetency(comp.category);
                                expandAll(); // Ensure experiences open when clicked
                              }
                            }}
                            className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-start space-x-2 group ${
                              isSelected
                                ? "bg-[#176b68] border-[#176b68] text-white shadow"
                                : "bg-[#f8faf9] border-[#ccd7d5]/60 text-[#1f2d33] hover:border-[#176b68] hover:bg-white"
                            }`}
                          >
                            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                              isSelected ? "bg-white" : "bg-[#176b68] group-hover:scale-125 transition-transform"
                            }`} />
                            <div>
                              <strong className="block font-semibold">{comp.category}</strong>
                              <span className={`text-[10px] leading-relaxed block mt-0.5 ${
                                isSelected ? "text-[#ccd7d5]" : "text-[#52646a]"
                              }`}>
                                {comp.items}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Academic Publications & Citations */}
                  <div className="bg-white p-5 rounded-xl border border-[#ccd7d5] shadow-sm space-y-4">
                    <h3 className="font-display font-bold text-sm text-[#1f2d33] flex items-center space-x-1.5 border-b border-[#ccd7d5]/50 pb-2">
                      <BookOpen className="w-4 h-4 text-[#176b68]" />
                      <span>International Publications</span>
                    </h3>

                    <div className="space-y-3">
                      {publications.map((p, idx) => (
                        <div key={idx} className="p-3 bg-[#f8faf9] rounded-lg border-l-4 border-l-[#176b68] border border-[#ccd7d5]/50 text-xs">
                          <span className="font-mono text-[10px] font-bold text-[#176b68] tracking-widest uppercase block mb-1">
                            {p.venue}
                          </span>
                          {p.title && (
                            <h4 className="font-semibold text-[#1f2d33] mb-1 italic">
                              "{p.title}"
                            </h4>
                          )}
                          <p className="text-[#52646a] leading-relaxed">
                            {p.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Side: Work Experience Timeline with search/filter */}
                <div className="space-y-6 lg:col-span-8">
                  
                  {/* Experience Timeline Control Bar */}
                  <div className="bg-white p-4 rounded-xl border border-[#ccd7d5] shadow-sm flex items-center justify-between gap-4">
                    <span className="font-display font-bold text-sm text-[#1f2d33]">Milestones &amp; History</span>
                    {/* Timeline controls */}
                    <div className="flex items-center space-x-2 text-xs shrink-0">
                      <button
                        onClick={expandAll}
                        className="px-2.5 py-1.5 rounded bg-[#f3f6f5] hover:bg-[#ccd7d5]/40 border border-[#ccd7d5]/50 text-[#1f2d33] transition-colors"
                      >
                        Expand All
                      </button>
                      <button
                        onClick={collapseAll}
                        className="px-2.5 py-1.5 rounded bg-[#f3f6f5] hover:bg-[#ccd7d5]/40 border border-[#ccd7d5]/50 text-[#1f2d33] transition-colors"
                      >
                        Collapse All
                      </button>
                    </div>
                  </div>

                  {/* Highlight indicators if filtering */}
                  {selectedCompetency && (
                    <div className="bg-[#176b68]/10 border border-[#176b68]/30 px-4 py-2.5 rounded-lg flex items-center justify-between text-xs text-[#176b68]">
                      <div>
                        Found <strong className="font-bold">{filteredExperiences.length}</strong> matching roles mapping to <span className="underline font-semibold">{selectedCompetency}</span>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedCompetency(null);
                        }}
                        className="font-bold underline text-[#6b2430] hover:text-[#4d161f]"
                      >
                        Reset filter
                      </button>
                    </div>
                  )}

                  {/* Timeline Tree Wrapper */}
                  <div className="relative border-l-2 border-[#ccd7d5] ml-4 sm:ml-6 pl-4 sm:pl-8 space-y-6">
                    
                    {filteredExperiences.length === 0 ? (
                      <div className="bg-white p-8 rounded-xl border border-[#ccd7d5] text-center text-xs text-[#52646a]">
                        No matching experiences found. Try adjusting your search keywords.
                      </div>
                    ) : (
                      filteredExperiences.map((exp, index) => {
                        const isExpanded = !!expandedExperiences[exp.id];
                        return (
                          <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.4) }}
                            className="relative group"
                          >
                            {/* Timeline circle marker */}
                            <div className="absolute -left-[25px] sm:-left-[41px] top-4 w-4 h-4 rounded-full border-2 border-[#ccd7d5] bg-white group-hover:border-[#176b68] group-hover:bg-[#176b68] transition-colors flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-[#6b2430] rounded-full group-hover:bg-white" />
                            </div>

                            {/* Job Card */}
                            <div className="bg-white rounded-xl border border-[#ccd7d5] hover:shadow-md transition-all overflow-hidden">
                              
                              {/* Job Card Header */}
                              <button
                                onClick={() => toggleExpand(exp.id)}
                                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 select-none focus:outline-none"
                              >
                                <div className="space-y-1">
                                  <div className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="font-display font-extrabold text-sm sm:text-base text-[#1f2d33]">
                                      {exp.employer}
                                    </span>
                                    <span className="text-xs text-[#176b68] font-bold">
                                      {exp.dates}
                                    </span>
                                  </div>
                                  <h4 className="text-xs sm:text-sm font-semibold text-[#52646a]">
                                    {exp.role}
                                  </h4>
                                </div>
                                
                                <div className="text-xs text-[#ccd7d5] group-hover:text-[#176b68] flex items-center space-x-1">
                                  <span>{isExpanded ? "Collapse" : "Expand"}</span>
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4" />
                                  )}
                                </div>
                              </button>

                              {/* Job Details Expansion Panel */}
                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden border-t border-[#ccd7d5]/50 bg-[#f8faf9]/50"
                                  >
                                    <div className="p-4 sm:p-5 pt-2 space-y-3">
                                      <ul className="space-y-2 text-xs text-[#1f2d33] leading-relaxed">
                                        {exp.bullets.map((bullet, bIdx) => (
                                          <li key={bIdx} className="flex items-start space-x-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#6b2430] mt-1.5 shrink-0" />
                                            <span>{bullet}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>

                            </div>
                          </motion.div>
                        );
                      })
                    )}

                  </div>

                  {/* Education & Academic Credentials */}
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#ccd7d5] shadow-sm space-y-5">
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#1f2d33] flex items-center space-x-2 border-b border-[#ccd7d5]/50 pb-3">
                      <GraduationCap className="w-5 h-5 text-[#176b68]" />
                      <span>Education, Credentials &amp; Certifications</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {educationList.map((edu, idx) => (
                        <div key={idx} className="p-3.5 bg-[#f8faf9] rounded-xl border border-[#ccd7d5]/50 space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-semibold text-xs text-[#1f2d33] leading-snug">
                              {edu.degree}
                            </h4>
                            {edu.year && (
                              <span className="text-[10px] font-mono font-bold bg-[#6b2430]/10 text-[#6b2430] px-1.5 py-0.5 rounded shrink-0">
                                {edu.year}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#52646a]">
                            {edu.institution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Environment & Delivery Tools Grid */}
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#ccd7d5] shadow-sm space-y-5">
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#1f2d33] flex items-center space-x-2 border-b border-[#ccd7d5]/50 pb-3">
                      <Layers className="w-5 h-5 text-[#176b68]" />
                      <span>Enterprise Systems &amp; Delivery Matrix</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {environmentTechnologies.map((tech, idx) => (
                        <div key={idx} className="space-y-2">
                          <h4 className="text-xs font-bold text-[#176b68] tracking-wide uppercase">
                            {tech.category}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {tech.items.map((item, itemIdx) => (
                              <span
                                key={itemIdx}
                                className="px-2 py-0.5 bg-[#f3f6f5] border border-[#ccd7d5]/40 text-[#1f2d33] text-[10px] rounded"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          ) : (
            
            /* Traditional Styled CV Mode (for A4 Mimic & Printing) */
            <motion.div
              key="traditional"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white max-w-[210mm] mx-auto border border-[#ccd7d5] shadow-lg p-8 sm:p-12 text-[#1f2d33]"
              id="traditional-cv-view"
            >
              
              {/* Identity Header */}
              <div className="border-t-[7px] border-t-[#6b2430] border-b border-b-[#ccd7d5] pt-6 pb-4 mb-5 flex justify-between items-start gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h1 className="text-3xl font-display font-bold text-[#6b2430] tracking-tight">
                      {profileData.name}
                    </h1>
                    <p className="text-xs font-bold text-[#176b68] uppercase tracking-wider">
                      ({profileData.nationality})
                    </p>
                  </div>
                  <p className="text-[#176b68] font-bold text-sm mt-1">
                    {profileData.title}
                  </p>
                  <p className="text-xs text-[#52646a] mt-2 leading-relaxed">
                    {educationList[0].degree} | {profileData.clearance} | MSc Software Engineering | PSM I &amp; II | ITIL v3
                  </p>
                  <div className="text-xs font-semibold text-[#52646a] mt-1 flex flex-wrap gap-x-4">
                    <span>{profileData.location}</span>
                    <span>|</span>
                    <span>{profileData.phone}</span>
                    <span>|</span>
                    <a href={`mailto:${profileData.email}`} className="underline">{profileData.email}</a>
                  </div>
                </div>
                {profilePhoto && (
                  <div className="w-24 h-24 border border-[#ccd7d5] rounded-lg overflow-hidden shadow-sm shrink-0">
                    <img 
                      src={profilePhoto} 
                      alt="Dr. Jawwad Baig" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>

              {/* Professional Profile */}
              <div className="mb-5 space-y-1.5">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Professional Profile
                </h2>
                <p className="text-[11px] leading-relaxed text-[#1f2d33] text-justify">
                  {profileData.summary}
                </p>
              </div>

              {/* Core Competencies Grid */}
              <div className="mb-5 space-y-1.5">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Key Core Competencies
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 bg-[#f3f6f5] p-3 border-l-4 border-l-[#176b68] text-[11px]">
                  {competencies.map((comp, idx) => (
                    <p key={idx} className="leading-snug">
                      <strong className="text-[#176b68] font-bold">{comp.category}:</strong> {comp.items}
                    </p>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-5 space-y-1.5">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Selected Enterprise Delivery Outcomes
                </h2>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  {highlights.map((h, idx) => (
                    <div key={idx} className="p-2 border border-[#ccd7d5] border-t-2 border-t-[#6b2430]">
                      <strong className="block text-[#6b2430] font-bold">{h.title}</strong>
                      <span className="text-[#52646a]">{h.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Work Experience */}
              <div className="mb-5 space-y-3">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Professional Work Experience
                </h2>
                <p className="text-[10px] text-[#52646a] italic -mt-2">
                  Functional dual-titles reflect the documented leadership, planning, systems-analysis and technical-delivery scope performed.
                </p>

                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="text-[11px] space-y-1">
                      <div className="flex justify-between font-bold text-[12px]">
                        <span>
                          <span className="text-[#176b68]">{exp.employer}</span> | {exp.role}
                        </span>
                        <span className="text-[#6b2430]">{exp.dates}</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 pl-2 text-[#1f2d33] leading-relaxed">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="text-justify text-[11px]">
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Certifications */}
              <div className="mb-5 space-y-2">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Education &amp; Certifications
                </h2>
                <div className="space-y-1 text-[11px]">
                  {educationList.map((edu, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-[#e2e8e6] last:border-b-0">
                      <strong>{edu.degree}</strong>
                      <span className="text-[#52646a]">
                        {edu.institution} {edu.year ? `| ${edu.year}` : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publications */}
              <div className="mb-5 space-y-2">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  International Publications
                </h2>
                {publications.map((p, idx) => (
                  <p key={idx} className="text-[11px] pl-3 border-l-2 border-l-[#176b68] text-[#52646a]">
                    <strong className="text-[#1f2d33]">{p.venue}:</strong> {p.title ? `"${p.title}" - ` : ""}{p.description}
                  </p>
                ))}
              </div>

              {/* Technology Environment Matrix */}
              <div className="space-y-2">
                <h2 className="text-[#6b2430] font-bold text-xs uppercase tracking-widest border-b border-[#ccd7d5]/50 pb-1">
                  Enterprise Delivery Environment
                </h2>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1 list-disc list-inside text-[11px] text-[#52646a]">
                  {environmentTechnologies.map((tech, idx) => (
                    <li key={idx}>
                      <strong className="text-[#1f2d33]">{tech.category}:</strong> {tech.items.join(", ")}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Printer footer line */}
              <div className="mt-8 pt-4 border-t border-[#ccd7d5] flex justify-between text-[10px] text-[#52646a]">
                <span>British National | BPSS Security Cleared</span>
                <span>References available on request</span>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </main>



      <footer className="bg-[#1f2d33] text-[#ccd7d5] py-8 border-t border-white/10 text-center text-xs mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-display font-semibold text-sm text-white">Jawwad Baig, PhD</p>
          <p>Enterprise IT Delivery Leader | IT Planning Analyst | Computer Science (AI/NLG)</p>
          <p className="text-[10px] text-[#ccd7d5]/60 mt-4">
            &copy; {new Date().getFullYear()} Jawwad Baig. Designed with elegant Swiss typography &amp; interactive Gemini grounding. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
