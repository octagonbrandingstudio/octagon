import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white to-orange-50">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider"></div>
            <span className="text-orange-600 font-semibold text-sm uppercase">Get In Touch</span>
            <div className="section-divider"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have a question or ready to start your digital marketing journey? We'd love to hear from you. Get in touch with our team today.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'octagonbrandingstudio@gmail.com',
                link: 'mailto:octagonbrandingstudio@gmail.com',
              },
              {
                icon: Phone,
                title: 'Phone',
                value: '+91 93270 39289',
                link: 'tel:9327039289',
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'Ahmedabad, India',
                link: '#',
              },
              {
                icon: Clock,
                title: 'Business Hours',
                value: 'Mon - Fri: 9AM - 6PM',
                link: '#',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-gray-50 rounded-xl p-8 text-center border-2 border-gray-200 hover:border-orange-600 transition-colors">
                  <Icon className="text-orange-600 mx-auto mb-4" size={40} />
                  <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                  <a href={item.link} className="text-gray-700 hover:text-orange-600 transition-colors">
                    {item.value}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
              <h2 className="text-3xl font-bold text-black mb-8">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border-2 border-green-600 rounded-lg">
                  <p className="text-green-700 font-semibold">Thank you! We'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-black font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">Service Interested In</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="seo">SEO Optimization</option>
                    <option value="social-media">Social Media Marketing</option>
                    <option value="ppc">PPC Advertising</option>
                    <option value="video-editing">Video Editing</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-lg font-bold"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-black mb-4">Why Contact Us?</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Whether you're looking to start a new project, need a consultation, or have questions about our services, we're here to help. Our team is ready to discuss your needs and provide tailored solutions.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-8 border-2 border-orange-200">
                <h3 className="text-2xl font-bold text-black mb-4">Quick Response</h3>
                <p className="text-gray-700 mb-4">
                  We typically respond to inquiries within 24 hours. For urgent matters, please call us directly.
                </p>
                <div className="space-y-2 text-gray-700">
                  <p>📞 <strong>Phone:</strong> +91 93270 39289</p>
                  <p>📧 <strong>Email:</strong> octagonbrandingstudio@gmail.com</p>
                  <p>📍 <strong>Location:</strong> Ahmedabad, India</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
                <h3 className="text-2xl font-bold text-black mb-4">Our Services</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    SEO Optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    Social Media Marketing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    PPC Advertising
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    Video Editing & Production
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'What services does Octagon Media offer?',
                a: 'We offer SEO Optimization, Social Media Marketing, PPC Advertising, and Video Editing & Production services. Each service is customized to meet your specific business needs.',
              },
              {
                q: 'How long does it take to see results?',
                a: 'Results vary by service. PPC campaigns can show results within days, while SEO typically takes 3-6 months to show significant improvements. We provide regular reports to track progress.',
              },
              {
                q: 'What is your pricing model?',
                a: 'We offer flexible pricing packages tailored to your budget and needs. We provide transparent pricing with no hidden fees. Contact us for a custom quote.',
              },
              {
                q: 'Do you provide ongoing support?',
                a: 'Yes! We provide ongoing support and optimization for all our services. We believe in long-term partnerships with our clients.',
              },
              {
                q: 'Can you work with businesses of all sizes?',
                a: 'Absolutely! We work with startups, small businesses, and established companies. We customize our services to fit your business size and goals.',
              },
              {
                q: 'How do you measure success?',
                a: 'We use data-driven metrics and KPIs specific to your goals. We provide detailed reports and regular updates on campaign performance.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200 hover:border-orange-600 transition-colors">
                <h3 className="text-xl font-bold text-black mb-3">{faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
