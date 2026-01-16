"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Briefcase, Linkedin, Search, Users, Globe } from "lucide-react"

const features = [
  {
    icon: Briefcase,
    title: "Post to 200+ job boards",
    description: "Distribute your jobs to premium and free job boards worldwide with one click.",
  },
  {
    icon: Linkedin,
    title: "Great results on LinkedIn & Indeed",
    description: "Get promoted placement and better visibility on the top job sites.",
  },
  {
    icon: Search,
    title: "Passive candidate sourcing",
    description: "Find and engage passive candidates with AI-powered sourcing tools.",
  },
  {
    icon: Users,
    title: "Employee referral program",
    description: "Turn your team into recruiters with built-in referral tracking.",
  },
  {
    icon: Globe,
    title: "Careers page builder",
    description: "Create a beautiful, branded careers page that converts visitors into applicants.",
  },
]

export function TalentSourcingSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.05 })

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center max-w-3xl mx-auto transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            A complete talent sourcing solution
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Attract the best talent with powerful tools that get your jobs in front of the right candidates.
          </p>
        </div>

        <div ref={cardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-500 hover:-translate-y-1 ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
