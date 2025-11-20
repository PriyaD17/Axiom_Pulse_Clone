import React from 'react';

export default function Home() {
  return (
    <main className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* New Pairs */}
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">New Pairs</h2>

        </div>

        {/* Final Stretch */}
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Final Stretch</h2>
        
        </div>

        {/* Migrated */}
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Migrated</h2>
      
        </div>
      </div>
    </main>
  );
}