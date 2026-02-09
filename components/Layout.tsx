
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex justify-center bg-black min-h-screen">
      <div className="w-full max-w-md h-screen relative flex flex-col overflow-hidden border-x border-gray-800 shadow-2xl">
        {children}
      </div>
    </div>
  );
};
