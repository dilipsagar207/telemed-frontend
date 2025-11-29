import React from "react";

const LoadingState = ({ message = "Loading..." }) => (
  <div className="flex items-center justify-center py-10 text-slate-600">
    <div className="animate-spin h-10 w-10 rounded-full border-2 border-blue-500 border-t-transparent"></div>
    <p className="ml-3 text-sm">{message}</p>
  </div>
);

export default LoadingState;
