"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Check, Shield, Headphones, Zap } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Enterprise-grade security & compliance",
    description: "SOC 2 Type II certified with GDPR compliance and SSO support.",
  },
  {
    icon: Zap,
    title: "Powerful reporting tools",
    description: "Custom reports and analytics to drive data-informed decisions.",
  },
  {
    icon: Check,
    title: "270+ integrations",
    description: "Connect with your favorite tools and HRIS systems seamlessly.",
  },
  {
    icon: Headphones,
    title: "Outstanding support & training",
    description: "Dedicated success managers and 24/7 support when you need it.",
  },
]

const stats = [
  { value: "24+", label: "Hours saved per week" },
  { value: "95%", label: "Customer satisfaction" },
  { value: "3x", label: "Faster time to hire" },
]

export function StatsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.05 })

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center max-w-3xl mx-auto transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Built for demanding businesses</h2>
          <p className="mt-4 text-lg text-gray-600">Enterprise-ready features that scale with your organization.</p>
        </div>

        {/* Stats */}
        <div
          ref={contentRef}
          className={`mt-12 flex flex-wrap justify-center gap-8 md:gap-16 transition-all duration-700 delay-200 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-teal-600">{stat.value}</div>
              <div className="mt-2 text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`p-6 rounded-2xl bg-gray-50 hover:bg-teal-50 transition-all duration-500 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
