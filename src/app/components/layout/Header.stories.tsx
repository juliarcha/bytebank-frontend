import type { Meta, StoryObj } from '@storybook/react';
import React, { useState, useRef } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useClickOutside } from '@/hooks/useClickOutside';

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  
  decorators: [
    (Story) => (
      <div className="relative min-h-screen bg-brand-background pt-16"> 
        <Story /> 
        <div className="p-4 italic text-brand-text-primary/70">
          (Área de conteúdo principal simulada)
        </div>
      </div>
    ),
  ],
  
  argTypes: {
    onMenuClick: { control: false }, 
  },
  
  parameters: { 
     viewport: { 
       viewports: {
         mobile: { name: 'Mobile', styles: { width: '375px', height: '667px' } },
         desktop: { name: 'Desktop', styles: { width: '1280px', height: '800px' } },
       },
     },
     layout: 'fullscreen',
     nextjs: {
      appDirectory: true,
      navigation: { pathname: '/' }, 
    },
   },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  name: "Desktop",
  parameters: {
    viewport: { defaultViewport: 'desktop' }, 
  },
  args: {
    onMenuClick: () => console.log('Clique no menu da story Header na versão Desktop.') 
  }
};

export const Mobile: Story = {
  name: "Mobile",
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
  render: () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null); 
    const handleSidebarClose = () => setIsSidebarOpen(false);
    const handleSidebarOpen = () => setIsSidebarOpen(true); 
    useClickOutside(sidebarRef, () => { if (isSidebarOpen) handleSidebarClose(); });

    return (
      <>
        <Header onMenuClick={handleSidebarOpen} />

        <div ref={sidebarRef}>
          <Sidebar 
            isOpen={isSidebarOpen} 
            onClose={handleSidebarClose} 
          />
        </div>
         {isSidebarOpen && (
           <div
             className="fixed inset-0 bg-black/50 z-[55] transition-opacity duration-300 md:hidden" 
             aria-hidden="true"
           />
        )}
      </>
    );
  },
};