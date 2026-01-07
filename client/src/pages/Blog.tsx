import { Link } from 'wouter';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: '10 SEO Tips to Boost Your Website Rankings in 2024',
      excerpt: 'Learn the latest SEO strategies and best practices to improve your search engine rankings and drive organic traffic to your website.',
      category: 'SEO',
      author: 'Rajesh Verma',
      date: 'Jan 15, 2024',
      readTime: '5 min read',
      image: '/images/seo-services.jpg',
    },
    {
      id: 2,
      title: 'The Power of Video Marketing: Why Your Business Needs It',
      excerpt: 'Discover why video marketing is essential for modern businesses and how to create engaging video content that converts.',
      category: 'Video Marketing',
      author: 'Priya Singh',
      date: 'Jan 12, 2024',
      readTime: '7 min read',
      image: '/images/video-editing.jpg',
    },
    {
      id: 3,
      title: 'Social Media Trends 2024: What You Need to Know',
      excerpt: 'Stay ahead of the curve with the latest social media trends and strategies to maximize your social media presence.',
      category: 'Social Media',
      author: 'Neha Patel',
      date: 'Jan 10, 2024',
      readTime: '6 min read',
      image: '/images/social-media-marketing.jpg',
    },
    {
      id: 4,
      title: 'PPC Campaign Optimization: Maximizing Your ROI',
      excerpt: 'Learn proven strategies to optimize your PPC campaigns and achieve better results with lower cost per conversion.',
      category: 'PPC',
      author: 'Amit Desai',
      date: 'Jan 8, 2024',
      readTime: '8 min read',
      image: '/images/ppc-ads.jpg',
    },
    {
      id: 5,
      title: 'Digital Marketing Strategy: A Complete Guide for 2024',
      excerpt: 'A comprehensive guide to developing a digital marketing strategy that drives business growth and achieves your goals.',
      category: 'Strategy',
      author: 'Rajesh Verma',
      date: 'Jan 5, 2024',
      readTime: '10 min read',
      image: '/images/hero-digital-marketing.jpg',
    },
    {
      id: 6,
      title: 'Content Marketing: Creating Content That Converts',
      excerpt: 'Master the art of creating valuable content that engages your audience and drives conversions.',
      category: 'Content',
      author: 'Priya Singh',
      date: 'Dec 28, 2023',
      readTime: '6 min read',
      image: '/images/social-media-marketing.jpg',
    },
  ];

  const categories = ['All', 'SEO', 'Social Media', 'PPC', 'Video Marketing', 'Strategy', 'Content'];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white to-orange-50">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider"></div>
            <span className="text-orange-600 font-semibold text-sm uppercase">Blog</span>
            <div className="section-divider"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Digital Marketing Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends, tips, and strategies in digital marketing. Learn from our experts and grow your business.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-white">
        <div className="container">
          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-3 justify-center">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  cat === 'All'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-black hover:bg-orange-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-orange-600 hover:shadow-lg transition-all duration-300 card-hover"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="space-y-3 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="text-gray-500">{post.readTime}</div>
                  </div>

                  {/* CTA */}
                  <button className="flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all">
                    Read More <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Related Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'SEO Checklist',
                desc: 'A comprehensive checklist to optimize your website for search engines.',
                icon: '📋',
              },
              {
                title: 'Social Media Guide',
                desc: 'Complete guide to social media marketing strategies and best practices.',
                icon: '📱',
              },
              {
                title: 'PPC Best Practices',
                desc: 'Learn the best practices for running successful PPC campaigns.',
                icon: '💡',
              },
            ].map((resource, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-orange-600 transition-colors text-center cursor-pointer">
                <div className="text-5xl mb-4">{resource.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.desc}</p>
                <button className="text-orange-600 font-semibold hover:text-orange-700">
                  Download →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to get the latest digital marketing tips, trends, and insights delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
