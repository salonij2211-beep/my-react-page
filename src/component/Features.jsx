import {React} from 'react';
import {useNavigate} from 'react-router-dom';
const Features = () => {
  const navigate = useNavigate();
  return (
    <section className="py-16 bg-gray-100">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Our Features
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-4">
        
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <h3 className="text-xl font-semibold mb-2 text-purple-600">
            Fast Performance
          </h3>
          <p className="text-gray-600">
            Optimized for speed and smooth user experience.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center" >
          <h3 className="text-xl font-semibold mb-2 text-blue-600">
            Responsive Design
          </h3>
          <p className="text-gray-600">
            Works perfectly on mobile, tablet, and desktop.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <h3 className="text-xl font-semibold mb-2 text-green-600">
            Easy Customization
          </h3>
          <p className="text-gray-600">
            Simple and clean code structure for quick changes.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <h3 className="text-xl font-semibold mb-2 text-red-600">
            Secure
          </h3>
          <p className="text-gray-600">
            Built with best practices to keep data safe.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <h3 className="text-xl font-semibold mb-2 text-indigo-600">
            Modern UI
          </h3>
          <p className="text-gray-600">
            Clean and modern interface for better usability.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Features;