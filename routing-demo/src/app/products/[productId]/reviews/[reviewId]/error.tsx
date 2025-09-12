"use client";

import React from "react";

const ErrorBoundary = ({ error }: { error: Error }) => {
  return (
    <div>
      <h1>{error.message}</h1>
      <h1>Error occur</h1>
    </div>
  );
};

export default ErrorBoundary;
