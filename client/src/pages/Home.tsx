import { Link } from 'wouter';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  const services = [
    {
      title: 'SEO',
      description: 'Boost your online visibility with our proven SEO strategies and rank higher on search engines.',
      icon: '🔍',
      href: '/services/seo',
    },
    {
      title: 'Social Media Marketing',
      description: 'Engage your audience and build brand loyalty through strategic social media campaigns.',
      icon: '📱',
      href: '/services/social-media',
    },
    {
      title: 'PPC Ads',
      description: 'Drive immediate results with targeted PPC campaigns that convert visitors into customers.',
      icon: '💰',
      href: '/services/ppc',
    },
    {
      title: 'Video Editing',
      description: 'Create compelling video content that tells your brand story and captivates your audience.',
      icon: '🎬',
      href: '/services/video-editing',
    },
  ];

  const stats = [
    { number: '15+', label: 'Projects Completed' },
    { number: '10+', label: 'Ongoing Projects' },
    { number: '30+', label: 'Happy Clients' },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'TechStart Solutions',
      text: 'Octagon Media transformed our digital presence. Our website traffic increased by 300% in just 3 months!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      company: 'Fashion Forward Boutique',
      text: 'Their social media strategy is exceptional. We saw a significant boost in sales and customer engagement.',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      company: 'E-commerce Hub',
      text: 'Professional, reliable, and results-driven. Octagon Media exceeded our expectations on every project.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-white via-white to-orange-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="accent-bar"></div>
                  <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Welcome to Octagon Media</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-black leading-tight">
                  Elevate Your Digital Presence
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  We're a premium digital marketing agency based in Ahmedabad, delivering cutting-edge solutions in SEO, Social Media Marketing, PPC Ads, and Video Editing.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <a className="btn-primary flex items-center justify-center gap-2">
                    Get Started <ArrowRight size={20} />
                  </a>
                </Link>
                <Link href="/services">
                  <a className="btn-secondary flex items-center justify-center gap-2">
                    Explore Services
                  </a>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-3xl font-bold text-orange-600">{stat.number}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hero-digital-marketing.jpg"
                  alt="Digital Marketing Team"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-600 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="section-divider"></div>
              <span className="text-orange-600 font-semibold text-sm uppercase">Our Services</span>
              <div className="section-divider"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Comprehensive Digital Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From SEO optimization to creative video editing, we offer a complete suite of digital marketing services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <Link key={idx} href={service.href}>
                <a className="rounded-xl p-8 hover:border-orange-600">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-black mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="flex items-center gap-2 text-orange-600 font-semibold">
                    Learn More <ArrowRight size={20} />
                  </div>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-bar"></div>
                <span className="text-orange-600 font-semibold text-sm uppercase">Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-8">
                Partner with the Best
              </h2>

              <ul className="space-y-4">
                {[
                  'Proven track record with 15+ completed projects',
                  'Expert team of digital marketing professionals',
                  'Data-driven strategies for measurable results',
                  'Transparent communication and regular reporting',
                  'Customized solutions tailored to your business',
                  'Competitive pricing without compromising quality',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/seo-services.jpg"
                  alt="Why Choose Us"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="section-divider"></div>
              <span className="text-orange-600 font-semibold text-sm uppercase">Client Success</span>
              <div className="section-divider"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-orange-600 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-black">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's work together to achieve your digital marketing goals. Contact us today for a free consultation.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Get Your Free Consultation
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
