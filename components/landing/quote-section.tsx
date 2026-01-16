"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function QuoteSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Our take on HR software</h2>
        <blockquote className="relative">
          <div className="text-6xl text-teal-300 absolute -top-4 -left-4">"</div>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic px-8">
            In the early days of Talentio, we believed all companies deserve access to the same powerful tools that were
            once reserved for enterprise companies with deep pockets. That belief still drives us today. We've built
            software that's easy to use, quick to implement, and delivers real results—without the enterprise price tag
            or complexity.
          </p>
          <div className="text-6xl text-teal-300 absolute -bottom-8 right-4 rotate-180">"</div>
        </blockquote>
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden">
            <img src="/professional-ceo-headshot-male.jpg" alt="CEO" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900">Marcus Chen</div>
            <div className="text-sm text-gray-600">CEO & Co-founder</div>
          </div>
        </div>
      </div>
    </section>
  )
}
