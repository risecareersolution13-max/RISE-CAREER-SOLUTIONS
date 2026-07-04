import ContactForm from '@/components/ContactForm';
import { FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We would love to hear from you</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-brand-black mb-8">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-brand-gold mt-2">
                    <FaPhone />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-brand-black">Phone</h3>
                    <a href="tel:+27792269644" className="text-gray-600 hover:text-brand-gold transition">
                      079 226 9644
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-brand-gold mt-2">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-brand-black">Email</h3>
                    <a href="mailto:risecareersolution13@gmail.com" className="text-gray-600 hover:text-brand-gold transition">
                      risecareersolution13@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-brand-gold mt-2">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-brand-black">WhatsApp</h3>
                    <a href="https://wa.me/27792269644" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-brand-gold transition">
                      +27 79 226 9644
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-brand-gold mt-2">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-brand-black">Location</h3>
                    <p className="text-gray-600">South Africa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-brand-black mb-8">Send us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;