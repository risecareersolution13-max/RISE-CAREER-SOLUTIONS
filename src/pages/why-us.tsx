import { FaRocket, FaCheckCircle, FaHandshake, FaStar, FaPhoneAlt } from 'react-icons/fa';

const WhyUs = () => {
  const reasons = [
    {
      title: 'Fast Recruitment',
      description: 'Quick turnaround times without compromising on quality.',
      icon: <FaRocket />,
    },
    {
      title: 'Pre-screened Candidates',
      description: 'All candidates are thoroughly vetted and pre-screened.',
      icon: <FaCheckCircle />,
    },
    {
      title: 'Affordable Solutions',
      description: 'Competitive pricing for all our services.',
      icon: <FaHandshake />,
    },
    {
      title: 'Professional Service',
      description: 'Dedicated team committed to excellence.',
      icon: <FaStar />,
    },
    {
      title: 'Reliable Communication',
      description: 'We keep you updated every step of the way.',
      icon: <FaPhoneAlt />,
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="section-title">Why Choose Rise Career Solutions?</h1>
          <p className="section-subtitle">We don't just fill positions, we open doors</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-5xl text-brand-gold mb-4">{reason.icon}</div>
              <h3 className="text-2xl font-bold text-brand-black mb-3">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyUs;