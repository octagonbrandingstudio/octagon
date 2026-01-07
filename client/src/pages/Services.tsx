import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Services() {
  const services = [
    {
      title: 'SEO Optimization',
      description: 'Improve your search engine rankings and drive organic traffic with our comprehensive SEO strategies.',
      image: '/images/seo-services.jpg',
      href: '/services/seo',
      features: ['Keyword Research', 'On-Page Optimization', 'Link Building', 'Technical SEO'],
    },
    {
      title: 'Social Media Marketing',
      description: 'Build a strong social presence and engage your audience across all major platforms.',
      image: '/images/social-media-marketing.jpg',
      href: '/services/social-media',
      features: ['Content Strategy', 'Community Management', 'Paid Social Ads', 'Analytics & Reporting'],
    },
    {
      title: 'PPC Advertising',
      description: 'Get immediate results with targeted pay-per-click campaigns that convert.',
      image: '/images/ppc-ads.jpg',
      href: '/services/ppc',
      features: ['Google Ads', 'Facebook Ads', 'Campaign Optimization', 'ROI Tracking'],
    },
    {
      title: 'Video Editing & Production',
      description: 'Create professional, engaging video content that tells your brand story.',
      image: '/images/video-editing.jpg',
      href: '/services/video-editing',
      features: ['Video Editing', 'Motion Graphics', 'Color Grading', 'Sound Design'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white to-orange-50">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider"></div>
            <span className="text-orange-600 font-semibold text-sm uppercase">Our Expertise</span>
            <div className="section-divider"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to help your business grow and succeed in the digital landscape.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="space-y-20">
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? 'lg:grid-cols-2 lg:[direction:rtl]' : ''
                }`}
              >
                {/* Image */}
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Content */}
                <div className="space-y-6" style={{ direction: 'ltr' }}>
                  <div className="flex items-center gap-3">
                    <div className="accent-bar"></div>
                    <span className="text-orange-600 font-semibold text-sm uppercase">Service</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold text-black">
                    {service.title}
                  </h2>

                  <p className="text-lg text-gray-700 leading-relaxed">
                    {service.description}
                  </p>

                  <div>
                    <p className="font-semibold text-black mb-4">What We Offer:</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={service.href}>
                    <a className="btn-primary inline-flex items-center gap-2 mt-8">
                      Learn More <ArrowRight size={20} />
                    </a>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600">
              We follow a proven methodology to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'We understand your business, goals, and target audience.' },
              { step: '02', title: 'Strategy', desc: 'We develop a customized strategy tailored to your needs.' },
              { step: '03', title: 'Execution', desc: 'We implement the strategy with precision and expertise.' },
              { step: '04', title: 'Optimization', desc: 'We monitor, analyze, and optimize for better results.' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 rounded-full bg-orange-600 text-white flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Choose the service that best fits your needs and let's begin your digital transformation journey.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Contact Us Today
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
