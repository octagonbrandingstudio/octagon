import { Link } from 'wouter';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ServiceVideoEditing() {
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
                Video Editing & Production
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Create compelling video content that captivates your audience and tells your brand story. From concept to final edit, we handle all aspects of video production.
              </p>
              <Link href="/contact">
                <a className="btn-primary inline-flex items-center gap-2">
                  Get Started <ArrowRight size={20} />
                </a>
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/video-editing.jpg"
                alt="Video Editing"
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
                title: 'Video Editing',
                desc: 'Professional editing of raw footage with transitions, effects, color correction, and sound design.',
              },
              {
                title: 'Motion Graphics',
                desc: 'Eye-catching animated graphics, text animations, and visual effects to enhance your videos.',
              },
              {
                title: 'Color Grading',
                desc: 'Professional color correction and grading to ensure consistent, cinematic look across all footage.',
              },
              {
                title: 'Sound Design',
                desc: 'Audio editing, music selection, voiceover integration, and sound effects for immersive experience.',
              },
              {
                title: 'Video Production',
                desc: 'Full production services from concept development, scripting, filming to final delivery.',
              },
              {
                title: 'Animation & Explainers',
                desc: 'Create animated explainer videos, product demos, and animated presentations.',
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

      {/* Video Types */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Types of Videos We Create</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Promotional Videos', icon: '📢', desc: 'Showcase your products and services' },
              { name: 'Explainer Videos', icon: '📚', desc: 'Simplify complex concepts visually' },
              { name: 'Product Demos', icon: '🎯', desc: 'Highlight features and benefits' },
              { name: 'Social Media Videos', icon: '📱', desc: 'Optimized for all social platforms' },
              { name: 'Corporate Videos', icon: '🏢', desc: 'Company culture and brand stories' },
              { name: 'Testimonial Videos', icon: '⭐', desc: 'Customer success stories' },
              { name: 'Event Coverage', icon: '🎬', desc: 'Professional event videography' },
              { name: 'Animated Ads', icon: '🎨', desc: 'Creative animated advertisements' },
              { name: 'YouTube Content', icon: '▶️', desc: 'Engaging long-form video content' },
            ].map((type, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 text-center border-2 border-gray-200 hover:border-orange-600 transition-colors">
                <div className="text-5xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{type.name}</h3>
                <p className="text-gray-600 text-sm">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">Our Production Process</h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: 'Concept & Planning',
                desc: 'We develop a creative concept and detailed plan for your video project.',
              },
              {
                step: 2,
                title: 'Scripting',
                desc: 'We write compelling scripts that tell your story and engage viewers.',
              },
              {
                step: 3,
                title: 'Pre-Production',
                desc: 'We handle storyboarding, location scouting, and crew coordination.',
              },
              {
                step: 4,
                title: 'Filming',
                desc: 'Professional videography with high-quality equipment and experienced crew.',
              },
              {
                step: 5,
                title: 'Post-Production',
                desc: 'Editing, color grading, motion graphics, sound design, and effects.',
              },
              {
                step: 6,
                title: 'Delivery',
                desc: 'Final video delivered in all required formats for various platforms.',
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

      {/* Why Video Matters */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Why Video Marketing Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { stat: '80%', desc: 'Of internet traffic will be video by 2025' },
              { stat: '85%', desc: 'Of consumers want to see videos from brands' },
              { stat: '1200%', desc: 'More shares for video content vs text + images' },
            ].map((item, idx) => (
              <div key={idx} className="text-center bg-white rounded-xl p-8 border-2 border-gray-200">
                <div className="text-5xl font-bold text-orange-600 mb-2">{item.stat}</div>
                <p className="text-gray-700 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Flexible Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Editing Only',
                price: '₹10,000',
                period: '/video',
                features: ['Video Editing', 'Basic Color Correction', 'Music & Sound', 'Delivery in 2 formats', 'Up to 3 revisions'],
              },
              {
                name: 'Production',
                price: '₹50,000',
                period: '/video',
                features: ['Full Production', 'Professional Filming', 'Editing & Color Grading', 'Motion Graphics', 'Sound Design', 'Unlimited Revisions'],
                highlighted: true,
              },
              {
                name: 'Monthly Package',
                price: '₹80,000',
                period: '/month',
                features: ['4 Videos/Month', 'Any Type of Content', 'Priority Turnaround', 'Dedicated Editor', 'Unlimited Revisions', 'Social Media Optimization'],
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
            Create Compelling Video Content
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's bring your vision to life with professional video production and editing services.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Request a Video Quote
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
