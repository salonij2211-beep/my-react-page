import React from 'react';
const FAQ = () => {
  return (
    <section className="py-16 bg-gray-100">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Frequently Asked Questions
      </h2>

      <div className="max-w-4xl mx-auto space-y-6 px-4">
        
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-purple-600 mb-2">
            Is this project beginner friendly?
          </h4>
          <p className="text-gray-600">
            Yes, this project is perfect for beginners learning React.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-purple-600 mb-2">
            Do I need backend knowledge?
          </h4>
          <p className="text-gray-600">
            No, this is a frontend-only landing page.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-purple-600 mb-2">
            Is the website responsive?
          </h4>
          <p className="text-gray-600">
            Yes, the design is fully responsive for all devices.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-purple-600 mb-2">
            Which technologies are used?
          </h4>
          <p className="text-gray-600">
            React, Tailwind CSS, and modern UI practices are used.
          </p>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
