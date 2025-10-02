import React from 'react';
import { MapPin, Compass, BarChart3, Rocket, ChevronRight } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

const StrategicPlanning: React.FC = () => {
  const heroAnimation = useScrollAnimation({ delay: 100 });
  const methodologyAnimation = useStaggeredAnimation(4, 120);
  const benefitsAnimation = useStaggeredAnimation(3, 120);
  const ctaAnimation = useScrollAnimation({ delay: 150 });
  return (
    <section className="py-20 md:py-32 geometric-bg-horizontal relative bg-zinc-50 theme-blue">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div
          ref={heroAnimation.elementRef}
          className={`text-center mb-16 scroll-hidden ${heroAnimation.isVisible ? 'scroll-visible' : ''}`}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-zinc-800 mb-6">
            Strategic Planning &
            <span className="block text-[#02446d]">Execution</span>
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-zinc-600 max-w-3xl mx-auto">
            Our Plan Target methodology ensures clear goal-setting, strategic planning, and flawless execution for achieving your business objectives.
          </p>
        </div>

        {/* Plan Target Excellence - Modern Timeline */}
        <div className="bg-[#0272b7] rounded-3xl p-8 md:p-12 shadow-2xl mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">Plan Target Excellence</h3>
          
          {/* Desktop Timeline */}
          <div className="hidden md:block">
            <div
              className="relative flex items-center justify-between max-w-6xl mx-auto"
            >
              {/* Timeline Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-white transform -translate-y-1/2 z-0"></div>
              
              {[
                {
                  icon: MapPin,
                  title: "Define",
                  description: "Clear goal identification and scope definition",
                  number: 1
                },
                {
                  icon: Compass,
                  title: "Plan",
                  description: "Strategic roadmap and resource allocation",
                  number: 2
                },
                {
                  icon: Rocket,
                  title: "Execute",
                  description: "Systematic implementation and monitoring",
                  number: 3
                },
                {
                  icon: BarChart3,
                  title: "Optimize",
                  description: "Continuous improvement and results analysis",
                  number: 4
                }
              ].map((step, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center">
                  <div
                    className="group bg-white rounded-2xl p-6 shadow-lg border-4 border-[#0272b7] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-64"
                  >
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-400 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                    
                    {/* Icon */}
                    <div className="bg-gradient-to-r from-blue-100 to-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-blue-200 group-hover:to-blue-50 transition-all duration-300">
                      <step.icon className="w-8 h-8 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                    </div>
                    
                    {/* Title */}
                    <h4 className="text-lg font-bold text-black mb-3 text-center">{step.title}</h4>
                    
                    {/* Description */}
                    <p className="text-gray-600 text-sm text-center leading-relaxed">{step.description}</p>
                  </div>
                  
                  {/* Arrow Connector */}
                  {index < 3 && (
                    <ChevronRight className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-6 h-6 text-white z-20" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Vertical Layout */}
          <div className="md:hidden space-y-6">
            <div>
              {[
                {
                  icon: MapPin,
                  title: "Define",
                  description: "Clear goal identification and scope definition",
                  number: 1
                },
                {
                  icon: Compass,
                  title: "Plan",
                  description: "Strategic roadmap and resource allocation",
                  number: 2
                },
                {
                  icon: Rocket,
                  title: "Execute",
                  description: "Systematic implementation and monitoring",
                  number: 3
                },
                {
                  icon: BarChart3,
                  title: "Optimize",
                  description: "Continuous improvement and results analysis",
                  number: 4
                }
              ].map((step, index) => (
                <div key={index} className="relative">
                  <div
                    className="bg-white rounded-2xl p-6 shadow-lg border-4 border-[#0272b7] hover:shadow-xl transition-all duration-300 relative"
                  >
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-400 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      {/* Icon */}
                      <div className="bg-gradient-to-r from-blue-100 to-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      
                      <div className="flex-1">
                        {/* Title */}
                        <h4 className="text-lg font-bold text-black mb-2">{step.title}</h4>
                        
                        {/* Description */}
                        <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Vertical Connector */}
                  {index < 3 && (
                    <div className="flex justify-center py-2">
                      <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-white rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div
          ref={benefitsAnimation.containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          <div
            className={`bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-none hover-scale hover-pop-border scroll-slide-left ${benefitsAnimation.visibleItems.has(0) ? 'scroll-visible' : ''}`}
            style={{ border: '4px solid #0272b7' }}
            onMouseEnter={e => e.currentTarget.style.border = '0'}
            onMouseLeave={e => e.currentTarget.style.border = '4px solid #0272b7'}
          >
            <h4 className="text-xl font-semibold text-zinc-800 mb-3">Goal Achievement</h4>
            <p className="text-zinc-600">95% of our clients achieve their strategic objectives within the planned timeline.</p>
          </div>
          
          <div
            className={`bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-none hover-scale hover-pop-border scroll-scale ${benefitsAnimation.visibleItems.has(1) ? 'scroll-visible' : ''}`}
            style={{ border: '4px solid #0272b7' }}
            onMouseEnter={e => e.currentTarget.style.border = '0'}
            onMouseLeave={e => e.currentTarget.style.border = '4px solid #0272b7'}
          >
            <h4 className="text-xl font-semibold text-zinc-800 mb-3">Risk Mitigation</h4>
            <p className="text-zinc-600">Comprehensive risk assessment and mitigation strategies for secure execution.</p>
          </div>
          
          <div
            className={`bg-white p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-none hover-scale hover-pop-border scroll-slide-right ${benefitsAnimation.visibleItems.has(2) ? 'scroll-visible' : ''}`}
            style={{ border: '4px solid #0272b7' }}
            onMouseEnter={e => e.currentTarget.style.border = '0'}
            onMouseLeave={e => e.currentTarget.style.border = '4px solid #0272b7'}
          >
            <h4 className="text-xl font-semibold text-zinc-800 mb-3">Scalable Framework</h4>
            <p className="text-zinc-600">Flexible methodology that adapts to organizations of any size and complexity.</p>
          </div>
        </div>

        {/* CTA */}
        <div
          ref={ctaAnimation.elementRef}
          className={`text-center scroll-scale ${ctaAnimation.isVisible ? 'scroll-visible' : ''}`}
        >
          <a 
            href="#contact" 
            className="inline-flex items-center px-8 py-4 bg-[#02446d] text-white font-semibold rounded-lg hover:bg-[#01355a] transition-colors hover-scale hover:shadow-[#02446d]/20"
          >
            Start Strategic Planning
          </a>
        </div>
      </div>
    </section>
  );
};

export default StrategicPlanning;