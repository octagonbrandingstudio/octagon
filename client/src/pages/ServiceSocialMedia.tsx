import { Link } from 'wouter';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ServiceSocialMedia() {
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
                Social Media Marketing
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Build a powerful social media presence that engages your audience and drives business growth. We create compelling content and manage your social channels across all major platforms.
              </p>
              <Link href="/contact">
                <a className="btn-primary inline-flex items-center gap-2">
                  Get Started <ArrowRight size={20} />
                </a>
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/social-media-marketing.jpg"
                alt="Social Media Marketing"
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
                title: 'Content Strategy',
                desc: 'We develop a comprehensive content strategy tailored to your brand voice and audience preferences.',
              },
              {
                title: 'Content Creation',
                desc: 'We create engaging, shareable content including posts, stories, reels, and videos that resonate with your audience.',
              },
              {
                title: 'Community Management',
                desc: 'We actively manage your social media communities, responding to comments and building meaningful relationships.',
              },
              {
                title: 'Social Media Advertising',
                desc: 'We run targeted paid social campaigns on Facebook, Instagram, LinkedIn, and TikTok to reach your ideal customers.',
              },
              {
                title: 'Influencer Partnerships',
                desc: 'We connect you with relevant influencers to amplify your brand message and reach new audiences.',
              },
              {
                title: 'Analytics & Insights',
                desc: 'We track performance metrics and provide detailed reports on engagement, reach, and ROI.',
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

      {/* Platforms We Manage */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Platforms We Manage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Facebook', icon: '👍', desc: 'Community building and engagement' },
              { name: 'Instagram', icon: '📸', desc: 'Visual storytelling and brand building' },
              { name: 'LinkedIn', icon: '💼', desc: 'B2B marketing and thought leadership' },
              { name: 'TikTok', icon: '🎵', desc: 'Viral content and younger demographics' },
              { name: 'Twitter', icon: '🐦', desc: 'Real-time engagement and trending topics' },
              { name: 'YouTube', icon: '▶️', desc: 'Video content and channel growth' },
              { name: 'Pinterest', icon: '📌', desc: 'Visual discovery and traffic generation' },
              { name: 'WhatsApp', icon: '💬', desc: 'Direct customer communication' },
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

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">Our Approach</h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: 'Audience Research',
                desc: 'We analyze your target audience to understand their preferences, behaviors, and pain points.',
              },
              {
                step: 2,
                title: 'Strategy Development',
                desc: 'We create a customized social media strategy aligned with your business goals.',
              },
              {
                step: 3,
                title: 'Content Creation',
                desc: 'We produce high-quality, on-brand content that engages and converts your audience.',
              },
              {
                step: 4,
                title: 'Campaign Management',
                desc: 'We manage paid campaigns, monitor performance, and optimize for better results.',
              },
              {
                step: 5,
                title: 'Community Engagement',
                desc: 'We actively engage with your audience, build relationships, and foster brand loyalty.',
              },
              {
                step: 6,
                title: 'Reporting & Optimization',
                desc: 'We provide detailed reports and continuously optimize your strategy for maximum impact.',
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
              { metric: '+250%', label: 'Average Engagement Increase' },
              { metric: '+180%', label: 'Follower Growth' },
              { metric: '+320%', label: 'Website Traffic from Social' },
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
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Flexible Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹20,000',
                period: '/month',
                features: ['1-2 Social Platforms', '4 Posts/Week', 'Basic Community Management', 'Monthly Reports'],
              },
              {
                name: 'Growth',
                price: '₹45,000',
                period: '/month',
                features: ['3-4 Social Platforms', '8 Posts/Week', 'Active Community Management', 'Paid Social Ads', 'Bi-weekly Reports'],
                highlighted: true,
              },
              {
                name: 'Premium',
                price: '₹75,000',
                period: '/month',
                features: ['All Platforms', 'Daily Content', '24/7 Community Management', 'Advanced Paid Campaigns', 'Weekly Reports', 'Influencer Partnerships'],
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
            Grow Your Social Media Presence
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's create a social media strategy that drives engagement, builds community, and grows your business.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Start Your Social Journey
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
