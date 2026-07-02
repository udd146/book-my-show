import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>

        <p className="text-gray-600 text-lg font-medium">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default Loader;