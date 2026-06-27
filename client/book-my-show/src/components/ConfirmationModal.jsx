import React from "react";

const ConfirmationModal = ({
  title = "Delete Movie",
  message = "Are you sure you want to delete this movie?",
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[420px] p-6">

        {/* Warning Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <span className="text-3xl">⚠️</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800">
          {title}
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-center mt-3">
          {message}
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">

          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-6 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Proceed
          </button>

        </div>

      </div>
    </div>
  );
};

export default ConfirmationModal;