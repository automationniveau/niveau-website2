import React from 'react';
import LightBlueBackground from './LightBlueBackground';
import { CheckCircle, TrendingUp, Target, Zap } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

const BusinessEfficiency: React.FC = () => {
  const heroAnimation = useScrollAnimation({ delay: 100 });
  const statsAnimation = useStaggeredAnimation(3, 150);
  const solutionsAnimation = useStaggeredAnimation(4, 200);
  const ctaAnimation = useScrollAnimation({ delay: 300 });

  return (
    <section className="py-12 md:py-16 relative overflow-hidden" style={{background: 'linear-gradient(120deg, #e3f2fd 0%, #b3e5fc 100%)'}}>
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div
          ref={heroAnimation.elementRef}
          className={`text-center mb-16 scroll-hidden bg-white bg-opacity-90 rounded-2xl shadow-lg z-10 relative px-8 py-8 max-w-4xl mx-auto ${heroAnimation.isVisible ? 'scroll-visible' : ''}`}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-6 mt-2">
            Business Efficiency
            <span className="block text-[#0272b7]">Solutions</span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-zinc-600 max-w-2xl mx-auto mb-2">
            Custom solutions and operational optimization services designed to streamline your business operations and deliver measurable results.
          </p>
        </div>

        {/* Stats Section */}
        
                    {/* Solutions Grid */}
                    <div
                      ref={solutionsAnimation.containerRef}
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
                    >
                      {[ 
                        {
                          icon: TrendingUp,
                          title: "Operational Streamlining",
                          description: "Eliminate inefficiencies and optimize workflows to boost productivity by up to 40%."
                        },
                        {
                          icon: Target,
                          title: "Custom Solutions",
                          description: "Tailored business solutions designed specifically for your industry and operational needs."
                        },
                        {
                          icon: CheckCircle,
                          title: "Measurable Results",
                          description: "Track performance improvements with detailed analytics and reporting systems."
                        },
                        {
                          icon: Zap,
                          title: "Rapid Implementation",
                          description: "Quick deployment with minimal disruption to your existing operations."
                        }
                      ].map((solution, index) => (
                        <div
                          key={index}
                          className={`flex flex-col items-center text-center p-6 rounded-2xl border-4 border-blue-300 bg-white h-64 ${
                            solutionsAnimation.visibleItems.has(index) ? 'scroll-visible' : ''
                          }`}
                        >
                          <div className="bg-[#02446d]/10 p-3 rounded-lg hover-scale hover-pop-border hover:shadow-[#0272b7]/20 mb-4">
                            <solution.icon className="w-6 h-6 text-[#0272b7]" />
                          </div>
                          <div className="flex-1 flex flex-col justify-center">
                            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-3">{solution.title}</h3>
                            <p className="text-sm md:text-base text-zinc-700 leading-relaxed">{solution.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
        {/* CTA */}
        <div
          ref={ctaAnimation.elementRef}
          className={`text-center scroll-scale ${ctaAnimation.isVisible ? 'scroll-visible' : ''}`}
        >
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-[#0272b7] text-white font-semibold rounded-lg hover:bg-[#02446d] transition-colors hover-lift hover-glow animate-bounce-subtle"
          >
            Optimize Your Business Today
          </a>
        </div>
      </div>
    </section>
  );
}

export default BusinessEfficiency;