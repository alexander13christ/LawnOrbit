'use client';

import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import DemoChat from '@/components/DemoChat';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = pageRef.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [mounted]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const section = document.getElementById(href.substring(1));
    if (section) {
      const heading = section.querySelector('h2') || section;
      const top = heading.getBoundingClientRect().top + window.pageYOffset - 150;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          business: formData.get('business'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          message: formData.get('message'),
        }),
      });
      setFormSubmitted(true);
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className={`min-h-screen bg-gray-950${mounted ? ' animations-ready' : ''}`} suppressHydrationWarning>
      <style jsx global>{`
        .animations-ready .scroll-animate {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .animations-ready .scroll-animate.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .animations-ready .scroll-animate-delay-1 { transition-delay: 0.1s; }
        .animations-ready .scroll-animate-delay-2 { transition-delay: 0.2s; }
        .animations-ready .scroll-animate-delay-3 { transition-delay: 0.3s; }
        .animations-ready .scroll-animate-delay-4 { transition-delay: 0.4s; }
      `}</style>

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-green-400">AI-Powered Customer Support</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Turn Website Visitors Into
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Booked Customers</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Give your lawn care business a 24/7 AI assistant that answers questions, provides quotes, and books jobs while you&apos;re out in the field.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-semibold rounded-full hover:shadow-xl hover:shadow-green-500/25 transition-all text-center"
            >
              Book a Demo
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleNavClick(e, '#how-it-works')}
              className="w-full sm:w-auto px-8 py-4 text-white font-semibold rounded-full border border-white/20 hover:bg-white/5 hover:border-white/30 transition-all text-center"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
              Features
            </span>
            <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to Convert More Leads
            </h2>
            <p className="scroll-animate scroll-animate-delay-2 text-lg text-gray-400 max-w-2xl mx-auto">
              LawnOrbit gives your business the tools to engage customers instantly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="scroll-animate group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">24/7 AI Availability</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Never miss a lead again. Your AI responds to every inquiry instantly — day or night, weekends and holidays. While you&apos;re out on a job, your AI is handling the phones.
              </p>
            </div>

            <div className="scroll-animate scroll-animate-delay-1 group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Instant Booking</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Customers book appointments directly in the chat. Your AI checks your real-time availability, applies your scheduling rules, and sends automatic confirmations — syncing straight to your calendar so nothing falls through the cracks.
              </p>
            </div>

            <div className="scroll-animate scroll-animate-delay-2 group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Custom Branding</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Your AI looks and feels like a natural part of your website. Match your colors, tone, and business name so customers get a seamless experience from first click to booked job.
              </p>
            </div>

            <div className="scroll-animate scroll-animate-delay-3 group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Conversation Logging</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Every conversation is saved so your AI gets smarter over time — learning your customers&apos; questions and refining its responses to fit your business perfectly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why LawnOrbit Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gray-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="scroll-animate text-3xl md:text-5xl font-bold text-white mb-4">
              Built for lawn care. Handled for you.
            </h2>
            <p className="scroll-animate scroll-animate-delay-1 text-lg text-gray-400 max-w-2xl mx-auto">
              We do the heavy lifting — you just keep mowing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="scroll-animate group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Knows Your Industry</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Pre-trained on lawn care services, seasonal questions, and local pricing so it sounds like it&apos;s been part of your team for years.
              </p>
            </div>

            <div className="scroll-animate scroll-animate-delay-1 group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Connects to Your Tools</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                We integrate directly with Google Calendar, Jobber, and Housecall Pro. Bookings flow straight into whatever you already use.
              </p>
            </div>

            <div className="scroll-animate scroll-animate-delay-2 group bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">We Handle Everything</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Setup, customization, updates, and ongoing tuning — all done for you. No technical knowledge needed, ever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gray-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
              How It Works
            </span>
            <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
              Get Started in Three Simple Steps
            </h2>
            <p className="scroll-animate scroll-animate-delay-2 text-lg text-gray-400 max-w-2xl mx-auto">
              We handle the setup so you can focus on your business
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-emerald-500/50 to-green-500/50 transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="scroll-animate relative flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 md:text-right order-2 md:order-1">
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-2xl p-6 border border-white/5 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold text-white mb-2">We Set Up Your AI Assistant</h3>
                    <p className="text-gray-400">
                      Tell us about your services, pricing, and service area. We&apos;ll train your AI to answer questions just like you would.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 order-1 md:order-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-gray-900 text-xl font-bold shadow-lg shadow-green-500/30">
                    1
                  </div>
                </div>
                <div className="flex-1 order-3 hidden md:block"></div>
              </div>

              {/* Step 2 */}
              <div className="scroll-animate scroll-animate-delay-1 relative flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 hidden md:block"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-gray-900 text-xl font-bold shadow-lg shadow-green-500/30">
                    2
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-2xl p-6 border border-white/5 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold text-white mb-2">We Set It Up On Your Website</h3>
                    <p className="text-gray-400">
                      Our team handles the entire integration. We&apos;ll connect LawnOrbit to your existing website — no technical knowledge required on your end.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="scroll-animate scroll-animate-delay-2 relative flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 md:text-right order-2 md:order-1">
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-2xl p-6 border border-white/5 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold text-white mb-2">Your AI Books Jobs Automatically</h3>
                    <p className="text-gray-400">
                      Your AI assistant answers questions, provides quotes, and schedules appointments—24/7.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 order-1 md:order-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-gray-900 text-xl font-bold shadow-lg shadow-green-500/30">
                    3
                  </div>
                </div>
                <div className="flex-1 order-3 hidden md:block"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
              Live Demo
            </span>
            <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
              See It In Action
            </h2>
            <p className="scroll-animate scroll-animate-delay-2 text-lg text-gray-400 max-w-2xl mx-auto">
              Try a live conversation with a real LawnOrbit AI assistant.
            </p>
          </div>

          <div className="scroll-animate scroll-animate-delay-3">
            <DemoChat />
          </div>

          <p className="scroll-animate text-center text-gray-500 text-sm mt-8">
            This is a real AI assistant. Type a message to see how LawnOrbit works.
          </p>
        </div>
      </section>

      {/* Plans Section */}
      <section id="pricing" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gray-950"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
              Plans
            </span>
            <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
              Choose the Right Plan
            </h2>
            <p className="scroll-animate scroll-animate-delay-2 text-lg text-gray-400 max-w-2xl mx-auto">
              Whether you&apos;re just starting out or scaling up, we have a plan that fits.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="scroll-animate bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all">
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
              <p className="text-gray-400 mb-6">Perfect for single-location businesses getting started with AI support.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  1 business location
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Up to 500 conversations/month
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Basic customization
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Email support
                </li>
              </ul>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="block w-full py-3.5 text-center text-white font-semibold rounded-full border border-white/20 hover:bg-white/5 hover:border-white/30 transition-all"
              >
                Book a Demo
              </a>
            </div>

            <div className="scroll-animate scroll-animate-delay-1 relative bg-gradient-to-b from-green-500/10 to-emerald-500/5 rounded-2xl p-8 border border-green-500/30 hover:border-green-500/50 transition-all">
              <div className="absolute top-4 right-4 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs font-semibold text-green-400">
                Most Popular
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <p className="text-gray-400 mb-6">For growing businesses with multiple locations and high volume.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Unlimited locations
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Unlimited conversations
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Full branding & AI customization
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Priority support
                </li>
              </ul>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="block w-full py-3.5 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-semibold rounded-full hover:shadow-lg hover:shadow-green-500/25 transition-all"
              >
                Book a Demo
              </a>
            </div>
          </div>

          <p className="text-center text-gray-500 mt-8">Not sure which plan is right for you? Book a demo and we&apos;ll help you decide.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
                Get Started
              </span>
              <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Grow Your Business?
              </h2>
              <p className="scroll-animate scroll-animate-delay-2 text-lg text-gray-400">
                Fill out the form below and we&apos;ll get your AI assistant set up.
              </p>
            </div>

            {formSubmitted ? (
              <div className="scroll-animate scroll-animate-delay-3 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-white/5 backdrop-blur-sm text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                <p className="text-gray-400">We&apos;ll be in touch within 24 hours to schedule your demo.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="scroll-animate scroll-animate-delay-3 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-white/5 backdrop-blur-sm">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label htmlFor="business" className="block text-sm font-medium text-gray-300 mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      id="business"
                      name="business"
                      required
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Smith's Lawn Care"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message <span className="text-gray-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your business..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-semibold rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formSubmitting ? 'Sending...' : 'Book a Demo'}
                </button>

                <p className="text-center text-gray-500 text-sm mt-4">
                  Have questions first?{' '}
                  <a
                    href="#faq"
                    onClick={(e) => handleNavClick(e, '#faq')}
                    className="text-green-400 hover:underline"
                  >
                    Browse our FAQ
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>

        <div className="relative max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="scroll-animate inline-block px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium rounded-full mb-4">
              FAQ
            </span>
            <h2 className="scroll-animate scroll-animate-delay-1 text-3xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="scroll-animate scroll-animate-delay-2 space-y-3">
            {[
              {
                q: "Can it handle multiple locations?",
                a: "Yes — each location gets its own AI assistant, customized with its own services, hours, and team details."
              },
              {
                q: "Does it work after hours?",
                a: "Your AI never clocks out. It handles inquiries 24/7 — evenings, weekends, and holidays included."
              },
              {
                q: "Can it book directly into our calendar?",
                a: "Yes. Your AI connects to your calendar and books appointments based on your real availability and scheduling rules — no double bookings, no back and forth."
              },
              {
                q: "What if it gets something wrong?",
                a: "We monitor conversations and fine-tune your AI on an ongoing basis. If anything needs adjusting, we handle it fast."
              },
              {
                q: "Do you handle the scripts and pricing setup?",
                a: "Completely. You tell us about your services and pricing, and we build and configure everything for you."
              },
              {
                q: "What systems do you integrate with?",
                a: "Google Calendar, Jobber, Housecall Pro, and more. Tell us what you use and we'll handle the connection."
              },
              {
                q: "Can I keep my current CRM?",
                a: "Absolutely. LawnOrbit plugs into your existing setup — nothing about how you run your business needs to change."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-xl border border-white/5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-950 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">LawnOrbit</span>
            </div>
            <p className="text-gray-500 text-sm" suppressHydrationWarning>
              &copy; {new Date().getFullYear()} LawnOrbit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
