'use client';

export default function SimplePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Cycle Companion 💕
        </h1>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Welcome!</h2>
          <p className="text-gray-600">
            This is a simple test to make sure the basic setup is working.
          </p>
          <button className="mt-4 bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600">
            Test Button
          </button>
        </div>
      </div>
    </div>
  );
}
