import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-cream to-white py-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-brand-gold">Connecting</span>
              <br />
              <span className="text-brand-black">People with Opportunities</span>
            </h1>
          </div>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Rise Career Solutions is dedicated to connecting skilled candidates with employers across South Africa.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/services" className="btn-primary flex items-center justify-center gap-2">
              Hire Staff <FaArrowRight />
            </Link>
            <Link href="/contact" className="btn-secondary flex items-center justify-center gap-2">
              Find a Job <FaArrowRight />
            </Link>
            <Link href="/contact" className="btn-outline flex items-center justify-center gap-2">
              Contact Us <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-teal text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold text-brand-gold mb-2">500+</div>
            <p className="text-lg">Jobs Filled</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-brand-gold mb-2">1000+</div>
            <p className="text-lg">Candidates Placed</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-brand-gold mb-2">200+</div>
            <p className="text-lg">Companies Served</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;