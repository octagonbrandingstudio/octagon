import { Link } from 'wouter';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ServiceSEO() {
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
                SEO Optimization
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Boost your online visibility and dominate search engine rankings with our comprehensive SEO strategies. We help your business reach the right audience at the right time.
              </p>
              <Link href="/contact">
                <a className="btn-primary inline-flex items-center gap-2">
                  Get Started <ArrowRight size={20} />
                </a>
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/seo-services.jpg"
                alt="SEO Services"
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
                title: 'Keyword Research & Analysis',
                desc: 'We identify high-value keywords that your target audience is searching for, ensuring your content reaches the right people.',
              },
              {
                title: 'On-Page Optimization',
                desc: 'We optimize your website content, meta tags, headings, and structure to improve search engine visibility.',
              },
              {
                title: 'Technical SEO',
                desc: 'We ensure your website has a solid technical foundation with fast loading times, mobile responsiveness, and proper indexing.',
              },
              {
                title: 'Link Building',
                desc: 'We develop a strategic link-building campaign to increase your domain authority and improve search rankings.',
              },
              {
                title: 'Content Strategy',
                desc: 'We create SEO-optimized content that engages your audience and ranks well on search engines.',
              },
              {
                title: 'Analytics & Reporting',
                desc: 'We provide detailed reports tracking your rankings, traffic, and conversions to measure success.',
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

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">Why SEO Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '93%',
                title: 'Online Experiences',
                desc: 'Start with a search engine, making SEO crucial for visibility.',
              },
              {
                number: '70%',
                title: 'Organic Traffic',
                desc: 'Organic search drives more traffic than paid advertising.',
              },
              {
                number: '3x',
                title: 'More Clicks',
                desc: 'First page results get 3x more clicks than second page.',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold text-orange-600 mb-2">{item.number}</div>
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12">Our SEO Process</h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: 'SEO Audit',
                desc: 'We conduct a comprehensive audit of your website to identify opportunities and areas for improvement.',
              },
              {
                step: 2,
                title: 'Strategy Development',
                desc: 'We create a customized SEO strategy based on your goals, competition, and target audience.',
              },
              {
                step: 3,
                title: 'Implementation',
                desc: 'We implement on-page, technical, and off-page SEO improvements to boost your rankings.',
              },
              {
                step: 4,
                title: 'Monitoring & Optimization',
                desc: 'We continuously monitor your performance and optimize your strategy for better results.',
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

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Transparent Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹15,000',
                period: '/month',
                features: ['Keyword Research', 'On-Page Optimization', 'Monthly Reporting', 'Up to 10 Keywords'],
              },
              {
                name: 'Professional',
                price: '₹35,000',
                period: '/month',
                features: ['Everything in Starter', 'Link Building', 'Content Optimization', 'Up to 25 Keywords', 'Weekly Updates'],
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'Contact us',
                features: ['Everything in Professional', 'Dedicated Account Manager', 'Custom Strategy', 'Unlimited Keywords', 'Priority Support'],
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
            Ready to Boost Your Rankings?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's work together to improve your search visibility and drive organic traffic to your website.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
              Schedule a Free Consultation
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
