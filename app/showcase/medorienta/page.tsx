"use client";

import React from "react";
import Image from "next/image";
import { Brain, FileText, Users, Trophy, Layout,Timer, ShieldUser} from "lucide-react";

// Imports for assets
import aiModelImg from './assets/AImodel.png'
import AvailabilityImg from './assets/Availability.png' 
import landingImg from "./assets/landingpage.png";
import doctorDashbordImg from "./assets/DoctorDashbord.png";
import adminImg from './assets/admin.png'
import homepageImg from './assets/homepage.png'

export default function BrainyDocsShowcase() {
  return (
    <main className="min-h-screen bg-[#fcfcfc]">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 bg-linear-to-b from-[#f8f1e6] via-[#f2e3c8] to-[#fcfcfc] text-[#3d352b] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pattern-grid-lg text-[#e0cfa6]"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              MedOrienta
            </h1>
            <p className="text-xl md:text-2xl text-[#5f564b] leading-relaxed mb-8">
              An intelligent SaaS medical platform that connects patients with healthcare providers, streamlining appointment management and integrating an AI module based on NLP for enhanced healthcare experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              {["React.js","Node.js","Tailwind CSS","Prisma ORM","FastAPI", "NLP","PyTorch", "Figma","MySQL","Healthcare Tech","SaaS"
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/50 rounded-full text-sm font-medium backdrop-blur-sm border border-[#b58905]/20 text-[#3d352b]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* AI Recommendation */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[#b58905] font-semibold">
                <Brain className="w-6 h-6" />
                <span>AI-Powered Doctor Search</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d352b]">
                Instant Doctor Recommendation
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Write your symptoms in natural language and let our AI instantly analyze it
                to recommend the best doctors that fit your symptoms. This feature allows patients
                to quickly find the right healthcare provider without having to navigate complex search filters,
                 making healthcare more accessible and efficient.
              </p>
            </div>
            <div className="relative">
              <Image
                width={800}
                height={800}
                placeholder="blur"
                src={aiModelImg}
                alt="AI Model Visualization"
                className="w-full h-auto rounded-xl "
              />
            </div>
          </div>

          {/* physician dashboard */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 md:order-1 relative">
              <Image
                width={800}
                height={800}
                placeholder="blur"
                src={doctorDashbordImg}
                alt="Document Upload"
                className="w-full h-auto rounded-xl "
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <div className="flex items-center gap-3 text-[#b58905] font-semibold">
                <FileText className="w-6 h-6" />
                <span>Practice Analytics</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d352b]">
                Real-time Doctor Dashboard
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Visualizes appointment trends, revenue, and patient activity across customizable date ranges.
                Features key performance metrics including total appointments, earnings, new patients, average rating, 
                and cancellation tracking, paired with an interactive daily stats chart for at-a-glance practice insights.
              </p>
            </div>
          </div>
          {/* Availability Management */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[#b58905] font-semibold">
                <Timer className="w-6 h-6" />
                <span>Doctor Availability Management</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d352b]">
                Scheduling Control Panel
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Allows physicians to define recurring weekly time slots and one-time blocked periods,
                ensuring patients can only book within available windows. Includes configurable
                booking rules such as buffer time, minimum notice, same-day booking, and auto-acceptance
                to fully automate appointment flow.
              </p>
            </div>
            <div className="relative">
              <Image
                width={800}
                height={800}
                placeholder="blur"
                src={AvailabilityImg}
                alt="AI Model Visualization"
                className="w-full h-auto rounded-xl "
              />
            </div>
          </div>

          {/* Super Admins */}
          <div className="bg-[#f8f1e6] rounded-3xl p-8 md:p-16 overflow-hidden relative mb-24">
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-[#b58905] font-semibold">
                  <ShieldUser className="w-6 h-6" />
                  <span>For Super Admins</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#3d352b]">
                  System Management
                </h2>
                <p className="text-[#5f564b] text-lg leading-relaxed">
                  A high-level platform control center giving administrators real-time control over users, appointments, 
                  doctor verification statuses, reviews, and logs across configurable time periods, with period-over-period 
                  comparison.
                </p>
              </div>
              <div className="relative">
                <Image
                  width={800}
                  height={800}
                  placeholder="blur"
                  src={adminImg}
                  alt="System Management"
                  className="w-full h-auto rounded-lg "
                />
              </div>
            </div>
          </div>

          {/* Landing / Overview */}
          <div className="flex flex-col items-center">
            <div className="text-center max-w-2xl mb-12">
              <div className="flex items-center justify-center gap-3 text-[#b58905] font-semibold mb-4">
                <Layout className="w-6 h-6" />
                <span>User Experience</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d352b] mb-4">
                Landing Page
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A fully responsive homepage for MedOrienta that communicates the platform's core value 
                proposition through a hero section, feature highlights, and a step-by-step booking flow walkthrough. 
                Designed to convert visitors into users with trust-building social proof stats, credential-verified doctor badges,
                 and clear calls-to-action guiding patients from symptom description to confirmed appointment.
              </p>
            </div>
            <div className="relative w-full max-w-4xl mx-auto">
              <Image
                height={800}
                width={800}
                placeholder="blur"
                src={homepageImg}
                alt="BrainyDocs Dashboard"
                className="w-full h-auto rounded-xl  border border-gray-100"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
