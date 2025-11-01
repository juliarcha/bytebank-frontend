'use client';

import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { Toaster } from 'sonner';

export const LayoutClient = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleCloseSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-brand-background">
      
      <Toaster richColors position="top-right" />
      <Header onMenuClick={() => setSidebarOpen(true)} />

      {isSidebarOpen && (
        <div
          onClick={handleCloseSidebar}
          className="fixed inset-0 bg-black/50 z-[55] transition-opacity duration-300 md:hidden"
          aria-hidden="true"
        />
      )}

      <div className={`
        flex-1 w-full flex flex-col md:flex-row
        pt-20 px-4 pb-4 gap-4
        md:pt-24 md:px-8 md:pb-8 md:gap-8
        
        lg:max-w-7xl lg:mx-auto
      `}>
        <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};