import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        What Our Users Say
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        
        <div className="bg-gray-100 p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <p className="text-gray-600 mb-4 italic">
            "This product is amazing! It helped me build my project faster."
          </p>
          <h4 className="text-lg font-semibold text-purple-600">
            Amit Sharma
          </h4>
          <span className="text-sm text-gray-500">
            Frontend Developer
          </span>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <p className="text-gray-600 mb-4 italic">
            "Clean UI and easy to use. Highly recommended!"
          </p>
          <h4 className="text-lg font-semibold text-purple-600">
            Neha Verma
          </h4>
          <span className="text-sm text-gray-500">
            UI Designer
          </span>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl shadow-md hover:shadow-xl transition text-center">
          <p className="text-gray-600 mb-4 italic">
            "Perfect for beginners learning React and CSS."
          </p>
          <h4 className="text-lg font-semibold text-purple-600">
            Rahul Singh
          </h4>
          <span className="text-sm text-gray-500">
            Student
          </span>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
