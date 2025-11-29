import React from "react";

const EmptyState = ({ message = "No data found." }) => (
  <p className="text-center py-10 text-slate-500 text-sm">{message}</p>
);

export default EmptyState;
