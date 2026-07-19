'use client';

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

interface Plan {
  name: string;
  description: string;
  monthlyPrice?: string;
  annualPrice?: string;
  price?: string;
  period: string;
  annualNote?: string;
  features: string[];
  cta: string;
  popular: boolean;
  color: 'blue' | 'orange' | 'purple';
}

interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const plans: Plan[] = [
  {
    name: "Learner",
    description: "Your personal AI tutor that adapts to your learning style",
    monthlyPrice: "$19",
    annualPrice: "$15",
    period: "/month",
    annualNote: "Billed annually ($180/year)",
    features: [
      "1-on-1 AI tutoring",
      "Math, Science & Languages",
      "Personalized study plans",
      "Progress tracking",
      "Mobile app access",
      "Email support"
    ],
    cta: "Start Free Trial",
    popular: false,
    color: "blue"
  },
  {
    name: "Scholar",
    description: "Unlock your full potential with advanced AI-powered features",
    monthlyPrice: "$49",
    annualPrice: "$39",
    period: "/month",
    annualNote: "Billed annually ($468/year)",
    features: [
      "Everything in Learner",
      "All subjects included",
      "Voice & video tutoring",
      "Exam prep & practice tests",
      "Offline mode",
      "Priority support",
      "Achievement badges",
      "Study streaks & rewards"
    ],
    cta: "Start Free Trial",
    popular: true,
    color: "orange"
  },
  {
    name: "Campus",
    description: "Full AI-powered learning solution for schools and districts",
    price: "Custom",
    period: "",
    features: [
      "Unlimited students",
      "Teacher dashboard & tools",
      "Parent portal",
      "Custom AI model training",
      "Dedicated account manager",
      "24/7 priority support",
      "Advanced analytics",
      "API integration",
      "On-premise option"
    ],
    cta: "Contact Sales",
    popular: false,
    color: "purple"
  }
];

const benefits: Benefit[] = [
  {
    title: "Reduce Teacher Workload",
    description: "Automate grading and provide instant feedback to students, freeing up teachers to focus on high-impact instruction.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    )
  },
  {
    title: "Improve Learning Outcomes",
    description: "Personalized AI tutoring adapts to each student's pace and learning style, improving engagement and retention.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    title: "Scalable Infrastructure",
    description: "Cloud-based solution that grows with your institution without compromising performance or security.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    )
  },
  {
    title: "Data-Driven Insights",
    description: "Comprehensive analytics help administrators make informed decisions about curriculum and student interventions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  }
];

interface PricingCardProps {
  plan: Plan;
  index: number;
}

function PricingCard({ plan, index }: PricingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isAnnual, setIsAnnual] = useState(false);

  const colorMap = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      button: "bg-blue-600 hover:bg-blue-700",
      accent: "text-blue-600",
      gradient: "from-blue-50 to-blue-100"
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      button: "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700",
      accent: "text-orange-600",
      gradient: "from-orange-50 to-orange-100"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      button: "bg-purple-600 hover:bg-purple-700",
      accent: "text-purple-600",
      gradient: "from-purple-50 to-purple-100"
    }
  };

  const colors = colorMap[plan.color];
  const displayPrice = isAnnual && plan.annualPrice ? plan.annualPrice : plan.monthlyPrice || plan.price;

  useGSAP(() => {
    gsap.fromTo(cardRef.current, 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, { scope: cardRef });

  return (
    <div 
      ref={cardRef}
      className={`
        relative flex flex-col p-6 sm:p-8 rounded-2xl border-2 transition-all duration-300
        ${plan.popular 
          ? `border-orange-300 bg-white shadow-xl shadow-orange-100 scale-105 z-10` 
          : `${colors.border} bg-white/80 backdrop-blur-sm hover:shadow-lg`
        }
      `}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-2xl font-extrabold ${colors.accent}`}>{plan.name}</h3>
        <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
      </div>

      <div className="mb-6">
        {plan.monthlyPrice ? (
          <>
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className={`text-sm font-medium ${!isAnnual ? 'text-slate-800' : 'text-slate-400'}`}>Monthly</span>
              <button
                type="button"
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isAnnual ? 'bg-orange-500' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isAnnual ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-medium ${isAnnual ? 'text-slate-800' : 'text-slate-400'}`}>
                Annual
                <span className="ml-1 text-xs text-green-600 font-semibold">Save 20%</span>
              </span>
            </div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-extrabold text-slate-800">{displayPrice}</span>
              <span className="text-slate-500">{plan.period}</span>
            </div>
            {isAnnual && plan.annualNote && (
              <p className="text-xs text-center text-slate-500 mt-1">{plan.annualNote}</p>
            )}
          </>
        ) : (
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold text-slate-800">{plan.price}</span>
            {plan.period && <span className="text-slate-500">{plan.period}</span>}
          </div>
        )}
      </div>

      <ul className="flex-1 space-y-3 mb-8">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <svg 
              className={`w-5 h-5 ${colors.accent} flex-shrink-0 mt-0.5`} 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-slate-600">{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`
          w-full py-3 px-6 rounded-xl text-white font-semibold transition-all duration-300
          ${plan.popular 
            ? `${colors.button} shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5` 
            : `${colors.button} hover:shadow-md hover:-translate-y-0.5`
          }
        `}
      >
        {plan.cta}
      </button>
    </div>
  );
}

interface BenefitCardProps {
  benefit: Benefit;
  index: number;
}

function BenefitCard({ benefit, index }: BenefitCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(cardRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: index * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 90%"
        }
      }
    );
  }, { scope: cardRef });

  return (
    <div 
      ref={cardRef}
      className="p-6 rounded-xl bg-white/60 backdrop-blur-sm border border-slate-200 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/50 transition-all duration-300 group"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300">
        {benefit.icon}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-2">{benefit.title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
    </div>
  );
}

export default function PricingSection() {
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }
    );
  }, { scope: headerRef });

  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-black opacity-30" style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div ref={headerRef} className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-sm font-semibold text-orange-600 uppercase tracking-wide">Pricing</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold">Unlock Your Learning Potential</h2>
          <p className="mt-4 text-lg text-slate-600">
            Start your journey today. All plans include a 14-day free trial with no credit card required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>

        <div className="text-center mb-16">
          <h3 className="text-2xl font-extrabold text-slate-800 mb-4">Why Learners & Schools Choose Edvay</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Join 50,000+ learners and 500+ schools transforming education with AI
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.title} benefit={benefit} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-lg shadow-orange-100/50">
            <p className="text-lg font-semibold text-slate-800">For schools & districts: Need a custom solution?</p>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
