import React from 'react';

const Pricing = () => {
  return (
    <section className="py-16 bg-gray-100">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Pricing Plans
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        
        {/* Basic Plan */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-4">Basic</h3>
          <p className="text-4xl font-bold text-purple-600 mb-6">₹0</p>

          <ul className="space-y-3 text-gray-600 mb-6">
            <li>✔ Free Access</li>
            <li>✔ Basic Features</li>
            <li>✔ Community Support</li>
          </ul>

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            Get Started
          </button>
        </div>

        {/* Pro Plan (Popular) */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg p-8 text-center scale-105">
          <h3 className="text-xl font-semibold mb-4">Pro</h3>
          <p className="text-4xl font-bold mb-6">₹999</p>

          <ul className="space-y-3 mb-6">
            <li>✔ All Features</li>
            <li>✔ Priority Support</li>
            <li>✔ Advanced Tools</li>
          </ul>

          <button className="w-full bg-white text-purple-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Buy Now
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-4">Enterprise</h3>
          <p className="text-4xl font-bold text-purple-600 mb-6">₹1999</p>

          <ul className="space-y-3 text-gray-600 mb-6">
            <li>✔ Unlimited Access</li>
            <li>✔ Dedicated Support</li>
            <li>✔ Custom Solutions</li>
          </ul>

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            Contact Us
          </button>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
