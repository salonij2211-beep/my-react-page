import React from 'react';

const FeatureTable = () => {
  return (
    <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-md overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-600 text-white">
            <th className="p-3 text-left">Feature</th>
            <th className="p-3 text-left">Description</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {/* Example Rows, tum 80 add kar sakti ho */}
          <tr className="border-b">
            <td className="p-3">Fast Performance</td>
            <td className="p-3">Optimized loading speed</td>
            <td className="p-3 text-green-600 font-semibold">Active</td>
          </tr>

          <tr className="border-b bg-gray-50">
            <td className="p-3">Responsive Design</td>
            <td className="p-3">Mobile & desktop friendly</td>
            <td className="p-3 text-green-600 font-semibold">Active</td>
          </tr>

          <tr>
            <td className="p-3">Security</td>
            <td className="p-3">Best security practices</td>
            <td className="p-3 text-yellow-600 font-semibold">In Progress</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default FeatureTable;
