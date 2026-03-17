import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

// Imports for assets
import solugentLogo from "./assets/employra.png";
import medorientaLogo from "./assets/medorienta.png";

const projects = [
  {
    id: "employra",
    title: "Employra",
    description:
      "A job portal web app that connects job seekers with employers through an intuitive platform.",
    logo: solugentLogo,
    link: "/showcase/employra",
    tags: ["React.js", "Tailwind CSS","Node.js","PostgreSQL","Prisma ORM", "Figma"],
  },
  {
    id: "MedOrienta",
    title: "MedOrienta",
    description:
      "An intelligent SaaS medical platform integrating advanced appointment management, secure communication and includes an artificial intelligence module based on NLP",
    logo: medorientaLogo,
    link: "/showcase/medorienta",
    tags: ["React.js","Node.js","Tailwind CSS","Prisma ORM","FastAPI", "NLP","PyTorch", "Figma","MySQL"],
  },
];

export default function ShowcasePage() {
  return (
    <main className="min-h-screen bg-[#fcfcfc]">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-linear-to-b from-[#f8f1e6] via-[#f2e3c8] to-[#fcfcfc] text-[#3d352b] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pattern-grid-lg text-[#e0cfa6]"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Project <span className="text-[#b58905]">Showcase</span>
          </h1>
          <p className="text-lg md:text-xl text-[#5f564b] max-w-2xl mx-auto leading-relaxed">
            A deep dive into some of the most impactful projects I&apos;ve
            built, featuring detailed case studies on design, development, and
            innovation.
          </p>
          <Link
            className={cn(buttonVariants(), "mt-4 scale-120")}
            href="https://github.com/Gueddari-Wassim"
            target="_blank"
          >
            <Github className="w-5 h-5 mr-2" />
            Visit my Github
          </Link>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                href={project.link}
                key={project.id}
                className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-[#b58905] text-white p-2 rounded-full">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex flex-col h-full">
                  <div className="mb-8 flex items-center justify-center h-32 bg-gray-50 rounded-2xl p-6 group-hover:bg-[#f8f1e6] transition-colors duration-300">
                    <div className="relative w-full h-full">
                      <Image
                        src={project.logo}
                        alt={`${project.title} Logo`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 grow">
                    <h2 className="text-2xl font-bold text-[#3d352b] group-hover:text-[#b58905] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full group-hover:bg-[#b58905]/10 group-hover:text-[#b58905] transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
