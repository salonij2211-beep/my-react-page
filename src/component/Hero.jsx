import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 px-6">
      
      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
        Build Your Product Faster
      </h1>

      <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
        Create beautiful and responsive landing pages using React.
      </p>

      <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-purple-100 transition">
        Get Started
      </button>

    </section>
  );
};

export default Hero;
