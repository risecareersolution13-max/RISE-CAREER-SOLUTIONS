import { FaPhone, FaEnvelope, FaWhatsapp, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-brand-gold">RISE</span>
              <span className="text-white">.</span>
            </h3>
            <p className="text-gray-300">Connecting people with opportunities.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-brand-gold">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-brand-gold transition">Home</a></li>
              <li><a href="/about" className="hover:text-brand-gold transition">About</a></li>
              <li><a href="/services" className="hover:text-brand-gold transition">Services</a></li>
              <li><a href="/contact" className="hover:text-brand-gold transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-brand-gold">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/services" className="hover:text-brand-gold transition">Recruitment</a></li>
              <li><a href="/services" className="hover:text-brand-gold transition">Staffing</a></li>
              <li><a href="/services" className="hover:text-brand-gold transition">CV Writing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-brand-gold">Get in Touch</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2">
                <FaPhone className="text-brand-gold" />
                <a href="tel:+27792269644" className="hover:text-brand-gold transition">079 226 9644</a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-brand-gold" />
                <a href="mailto:risecareersolution13@gmail.com" className="hover:text-brand-gold transition">Email Us</a>
              </li>
              <li className="flex items-center gap-2">
                <FaWhatsapp className="text-brand-gold" />
                <a href="https://wa.me/27792269644" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition">WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-brand-gold hover:text-white transition"><FaLinkedin size={24} /></a>
            <a href="#" className="text-brand-gold hover:text-white transition"><FaTwitter size={24} /></a>
            <a href="#" className="text-brand-gold hover:text-white transition"><FaFacebook size={24} /></a>
          </div>
          <p className="text-center text-gray-400">&copy; 2024 Rise Career Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;