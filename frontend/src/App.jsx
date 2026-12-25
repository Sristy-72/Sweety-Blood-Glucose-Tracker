import { Activity } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200 text-center">
        <Activity size={48} className="text-primary mx-auto mb-4" />

        <h1 className="text-4xl font-bold text-primary">Sweety</h1>

        <p className="text-gray-500 mt-2">
          Your personal blood glucose tracker
        </p>

        <button className="mt-6 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
