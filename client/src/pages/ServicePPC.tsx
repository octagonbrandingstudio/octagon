import { Link } from 'wouter';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ServicePPC() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white to-orange-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-bar"></div>
                <span className="text-orange-600 font-semibold text-sm uppercase">Service</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
                PPC Advertising
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Get immediate results with targeted pay-per-click campaigns. We manage Google Ads, Facebook Ads, and other platforms to drive qualified traffic and maximize your ROI.
              </p>
              <Link href="/contact">
                <a className="btn-primary inline-flex items-center gap-2">
                  Get Started <ArrowRight size={20} />
                </a>
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/ppc-ads.jpg"
                alt="PPC Advertising"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Google Ads Management',
                desc: 'We create and manage search, display, and shopping campaigns on Google to reach customers actively searching for your products.',
              },
              {
                title: 'Facebook & Instagram Ads',
                desc: 'We design targeted social ads to reach your ideal customers based on demographics, interests, and behaviors.',
              },
              {
                title: 'Campaign Strategy',
                desc: 'We develop data-driven strategies to maximize your ad spend and achieve your business objectives.',
              },
              {
                title: 'A/B Testing',
                desc: 'We continuously test different ad variations to identify what works best and optimize performance.',
              },
              {
                title: 'Landing Page Optimization',
                desc: 'We create and optimize landing pages that convert ad clicks into customers.',
              },
              {
                title: 'ROI Tracking & Reporting',
                desc: 'We provide transparent reporting on ad performance, conversions, and return on investment.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-8 border-l-4 border-orange-600">
                <h3 className="text-xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Platforms */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Platforms We Manage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Google Ads', icon: '🔍', desc: 'Search, Display, Shopping, YouTube' },
              { name: 'Facebook Ads', icon: '👍', desc: 'Feed, Stories, Reels, Messenger' },
              { name: 'Instagram Ads', icon: '📸', desc: 'Feed, Stories, Reels, Explore' },
              { name: 'LinkedIn Ads', icon: '💼', desc: 'Sponsored Content, InMail, Text Ads' },
              { name: 'TikTok Ads', icon: '🎵', desc: 'In-Feed Ads, TopView, Branded Effects' },
              { name: 'Microsoft Ads', icon: '🔎', desc: 'Bing Search, Yahoo, AOL' },
              { name: 'Amazon Ads', icon: '🛍️', desc: 'Sponsored Products, Brands, Display' },
              { name: 'Pinterest Ads', icon: '📌', desc: 'Promoted Pins, Carousel Ads' },
            ].map((platform, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 text-center border-2 border-gray-200 hover:border-orange-600 transition-colors">
                <div className="text-5xl mb-4">{platform.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{platform.name}</h3>
                <p className="text-gray-600 text-sm">{platform.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">Our PPC Process</h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: 'Strategy & Planning',
                desc: 'We analyze your business, competitors, and target audience to develop a winning PPC strategy.',
              },
              {
                step: 2,
                title: 'Campaign Setup',
                desc: 'We create and configure campaigns, ad groups, keywords, and targeting parameters.',
              },
              {
                step: 3,
                title: 'Ad Creation',
                desc: 'We write compelling ad copy and design visuals that grab attention and drive clicks.',
              },
              {
                step: 4,
                title: 'Landing Page Optimization',
                desc: 'We create high-converting landing pages that turn clicks into customers.',
              },
              {
                step: 5,
                title: 'Monitoring & Optimization',
                desc: 'We continuously monitor performance and optimize bids, keywords, and ads for better ROI.',
              },
              {
                step: 6,
                title: 'Reporting & Analysis',
                desc: 'We provide detailed reports on performance metrics, conversions, and ROI.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="w-16 h-16 rounded-full bg-orange-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-gray-700 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Results We Deliver</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { metric: '4.2x', label: 'Average ROI' },
              { metric: '35%', label: 'Average CTR Improvement' },
              { metric: '62%', label: 'Cost Per Lead Reduction' },
            ].map((item, idx) => (
              <div key={idx} className="text-center bg-white rounded-xl p-8 border-2 border-gray-200">
                <div className="text-5xl font-bold text-orange-600 mb-2">{item.metric}</div>
                <p className="text-gray-700 text-lg">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Transparent Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹25,000',
                period: '/month',
                features: ['1-2 Platforms', '₹50K Ad Budget', 'Campaign Setup & Management', 'Monthly Optimization', 'Basic Reporting'],
              },
              {
                name: 'Professional',
                price: '₹50,000',
                period: '/month',
                features: ['3-4 Platforms', '₹100K Ad Budget', 'Advanced Campaign Management', 'Weekly Optimization', 'Detailed Reporting', 'A/B Testing'],
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'Contact us',
                features: ['All Platforms', 'Unlimited Budget', 'Dedicated Account Manager', 'Daily Optimization', 'Advanced Analytics', 'Custom Reporting', 'Priority Support'],
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-8 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white border-2 border-orange-600 transform scale-105'
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-black'}`}>
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-orange-600'}`}>
                    {plan.price}
                  </span>
                  <span className={plan.highlighted ? 'text-orange-100' : 'text-gray-600'}>{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle size={20} className={plan.highlighted ? 'text-orange-100' : 'text-orange-600'} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <a
                    className={`block text-center py-3 rounded-lg font-bold transition-all duration-300 ${
                      plan.highlighted
                        ? 'bg-white text-orange-600 hover:bg-gray-100'
                        : 'bg-orange-600 text-white hover:bg-orange-700'
                    }`}
                  >
                    Get Started
                  </a>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Drive Immediate Results with PPC
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's create a PPC strategy that drives qualified traffic and maximizes your return on investment.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Start Your PPC Campaign
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
