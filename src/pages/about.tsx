const About = () => {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title">About Rise Career Solutions</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <p className="text-lg text-gray-700">
            Rise Career Solutions is a recruitment and staffing company dedicated to connecting employers with skilled candidates. We provide reliable recruitment, staffing, and career support services across South Africa.
          </p>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-brand-teal mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To bridge the gap between talented professionals and forward-thinking organizations by providing comprehensive recruitment, staffing, and career development solutions.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-brand-teal mb-4">Our Vision</h2>
            <p className="text-gray-700">
              To be South Africa's most trusted recruitment partner, known for connecting exceptional talent with exceptional opportunities.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-brand-teal mb-4">What We Do</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-brand-gold text-xl mt-1">✓</span>
                <span><strong>Recruitment Services:</strong> Find the perfect candidates for your organization</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold text-xl mt-1">✓</span>
                <span><strong>Staffing Solutions:</strong> Temporary, part-time, and permanent placements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold text-xl mt-1">✓</span>
                <span><strong>Career Support:</strong> CV writing, interview coaching, and career guidance</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold text-xl mt-1">✓</span>
                <span><strong>Event Staffing:</strong> Professional staff for your special events</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;