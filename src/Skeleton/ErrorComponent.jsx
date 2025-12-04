// ErrorComponent.js
import React from "react";

const ErrorComponent = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-5 bg-red-50 rounded-md border border-red-300 mt-5">
      <div className="text-xl font-semibold text-red-600">{message}</div>
      <button
        onClick={onRetry}
        className="mt-3 px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorComponent;
