import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <section className="flex-1 flex items-center justify-center py-32 bg-gradient-to-br from-white to-orange-50">
        <div className="container text-center">
          <div className="text-9xl font-bold text-orange-600 mb-4">404</div>
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
          <Link href="/">
            <a className="btn-primary inline-block">
              Go Back Home
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
