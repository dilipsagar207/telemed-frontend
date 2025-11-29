import React from "react";

const ErrorState = ({ message = "Something went wrong", onRetry }) => (
  <div className="text-center py-10">
    <p className="text-red-500">{message}</p>
    {onRetry && (
      <button
        className="mt-2 px-4 py-1.5 rounded-full bg-blue-600 text-white text-sm"
        onClick={onRetry}
      >
        Retry
      </button>
    )}
  </div>
);

export default ErrorState;
