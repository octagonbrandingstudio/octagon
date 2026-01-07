import { Link } from 'wouter';
import { ArrowRight, Users, Target, Zap } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function About() {
  const teamMembers = [
    { name: 'Rajesh Verma', role: 'CEO & Founder', image: '👨‍💼' },
    { name: 'Priya Singh', role: 'Head of Strategy', image: '👩‍💼' },
    { name: 'Amit Desai', role: 'Creative Director', image: '👨‍🎨' },
    { name: 'Neha Patel', role: 'Social Media Manager', image: '👩‍💻' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white to-orange-50">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider"></div>
            <span className="text-orange-600 font-semibold text-sm uppercase">About Us</span>
            <div className="section-divider"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Our Story
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Octagon Media is a premium digital marketing agency based in Ahmedabad, dedicated to helping businesses achieve their digital transformation goals through innovative strategies and expert execution.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-orange-600" size={32} />
                <h2 className="text-3xl font-bold text-black">Our Mission</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To empower businesses of all sizes with cutting-edge digital marketing solutions that drive growth, increase visibility, and deliver measurable results. We believe in the power of strategic digital marketing to transform businesses.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-orange-600" size={32} />
                <h2 className="text-3xl font-bold text-black">Our Vision</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To become the most trusted and innovative digital marketing partner for businesses seeking premium solutions. We aspire to be recognized for our excellence, creativity, and commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Why Choose Octagon Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Expert Team',
                desc: 'Our team consists of experienced digital marketing professionals with proven track records.',
              },
              {
                title: 'Data-Driven Approach',
                desc: 'We base all decisions on data and analytics to ensure maximum ROI for your campaigns.',
              },
              {
                title: 'Customized Solutions',
                desc: 'Every business is unique. We create tailored strategies that fit your specific needs.',
              },
              {
                title: 'Transparent Communication',
                desc: 'We keep you informed with regular updates, reports, and open communication channels.',
              },
              {
                title: 'Proven Results',
                desc: 'Our portfolio speaks for itself with 15+ completed projects and 30+ satisfied clients.',
              },
              {
                title: 'Affordable Pricing',
                desc: 'Premium quality services at competitive prices without compromising on quality.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-gray-200">
                <h3 className="text-2xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: 'Excellence', icon: '⭐', desc: 'We strive for excellence in everything we do.' },
              { value: 'Integrity', icon: '🤝', desc: 'We operate with transparency and honesty.' },
              { value: 'Innovation', icon: '💡', desc: 'We embrace new ideas and cutting-edge technologies.' },
              { value: 'Results', icon: '🎯', desc: 'We focus on delivering measurable results.' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{item.value}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 text-center border-2 border-gray-200 hover:border-orange-600 transition-colors">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-black mb-1">{member.name}</h3>
                <p className="text-orange-600 font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Projects Completed' },
              { number: '10+', label: 'Ongoing Projects' },
              { number: '30+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold text-orange-600 mb-2">{stat.number}</div>
                <p className="text-gray-700 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Our Journey</h2>
          <div className="space-y-8 max-w-2xl mx-auto">
            {[
              { year: '2019', event: 'Octagon Media Founded', desc: 'Started with a vision to revolutionize digital marketing in Ahmedabad.' },
              { year: '2020', event: 'First 10 Clients', desc: 'Achieved success with our first batch of satisfied clients.' },
              { year: '2021', event: 'Service Expansion', desc: 'Expanded services to include video editing and production.' },
              { year: '2023', event: 'Milestone: 30+ Clients', desc: 'Reached 30+ happy clients and 15+ completed projects.' },
              { year: '2024', event: 'Premium Agency Status', desc: 'Recognized as a premium digital marketing agency in Ahmedabad.' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="w-24 h-24 rounded-full bg-orange-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  {item.year}
                </div>
                <div className="bg-white rounded-xl p-6 border-2 border-gray-200 flex-1">
                  <h3 className="text-2xl font-bold text-black mb-2">{item.event}</h3>
                  <p className="text-gray-700">{item.desc}</p>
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
            Ready to Partner with Us?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's work together to achieve your digital marketing goals and grow your business.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Get In Touch
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
