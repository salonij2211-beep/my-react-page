import React from 'react';
import FeatureSide from './FeatureSide';
import FeatureTable from './FeatureTable';

const FeatureDetails = () => {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Feature Details
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 px-4">
        <FeatureSide />
        <FeatureTable />
      </div>
    </section>
  );
};

export default FeatureDetails;
