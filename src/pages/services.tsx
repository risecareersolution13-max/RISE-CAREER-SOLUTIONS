import ServiceCard from '@/components/ServiceCard';
import { FaUserTie, FaClock, FaCalendar, FaCoffee, FaHardHat, FaFileAlt } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      title: 'Recruitment',
      description: 'Find the perfect candidates for your organization with our comprehensive recruitment services.',
      icon: <FaUserTie />,
    },
    {
      title: 'Temporary Staffing',
      description: 'Flexible staffing solutions for short-term projects and seasonal demands.',
      icon: <FaClock />,
    },
    {
      title: 'Event Staffing',
      description: 'Professional staff for conferences, exhibitions, and special events.',
      icon: <FaCalendar />,
    },
    {
      title: 'Part-Time Staffing',
      description: 'Qualified candidates for part-time positions across various industries.',
      icon: <FaCoffee />,
    },
    {
      title: 'General Workers',
      description: 'Reliable general laborers for construction and industrial projects.',
      icon: <FaHardHat />,
    },
    {
      title: 'CV Writing & Enhancement',
      description: 'Professional CV writing services to showcase your skills and experience.',
      icon: <FaFileAlt />,
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="section-title">Our Services</h1>
          <p className="section-subtitle">Comprehensive recruitment and staffing solutions</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;