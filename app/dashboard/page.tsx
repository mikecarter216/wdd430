"use client";

import PopulationChart from "../ui/dashboard/population-chart";

export default function Page() {
  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600">
        Welcome to Acme Dashboard
      </h1>
      <p className="mt-2 text-gray-600">
        Start by exploring invoices and customers in your new app.
      </p>

      {/* Responsive Grid for Dashboard Panels */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Population Chart Panel */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Population Chart</h2>
          <PopulationChart />
        </div>

        {/* You can add more panels here */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Example Panel</h2>
          <p className="text-gray-500">This could be another chart or summary data.</p>
        </div>
      </div>
    </main>
  );
}
