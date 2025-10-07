export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
      <div className="text-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            🎨 Tailwind CSS Test
          </h1>
          
          {/* Test different Tailwind features */}
          <div className="space-y-4">
            <div className="bg-red-500 text-white p-4 rounded-lg shadow-lg">
              ✅ Basic colors and spacing
            </div>
            
            <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              ✅ Gradients and hover effects
            </div>
            
            <div className="bg-white border-2 border-yellow-400 p-4 rounded-lg">
              <p className="text-gray-700 font-semibold">
                ✅ Borders and text styling
              </p>
            </div>
            
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all duration-200 w-full">
              ✅ Button with hover states
            </button>
          </div>
          
          <div className="mt-6 text-sm text-gray-600">
            <p>If you see colors, gradients, shadows, and hover effects,</p>
            <p className="font-bold text-green-600">Tailwind CSS is working! 🎉</p>
          </div>
        </div>
      </div>
    </div>
  );
}