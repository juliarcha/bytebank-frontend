import type { Meta, StoryObj } from '@storybook/react';
import React, { useState, useRef } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useClickOutside } from '@/hooks/useClickOutside';

const meta: Meta<typeof Sidebar> = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  
  argTypes: {
    isOpen: { control: false },
    onClose: { control: false }, 
  },
  
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: { pathname: '/' }, 
    },
    viewport: { 
      viewports: {
        mobile: { name: 'Mobile', styles: { width: '375px', height: '667px' } },
        desktop: { name: 'Desktop', styles: { width: '1280px', height: '800px' } },
      },
      defaultViewport: 'mobile', 
    },
    layout: 'fullscreen', 
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  name: "Desktop",
  parameters: {
    viewport: { defaultViewport: 'desktop' }, 
    nextjs: { navigation: { pathname: '/transactions' } }, 
  },
  render: () => {
    const handleCloseDummy = () => console.log("Função 'onClose' chamada (simulação da story Sidebar na versão Desktop).");

    return (
      <div className="flex flex-row min-h-screen bg-brand-background">
        <header className="fixed top-0 left-0 right-0 z-50 h-16 p-5 bg-brand-primary-dark italic text-white/50">(Área de cabeçalho simulada)</header>
        <div className="w-full flex flex-row gap-8 pt-16 p-8">
          <Sidebar 
            isOpen={true} 
            onClose={handleCloseDummy} 
          />
          <div className="flex-1 p-4 mt-8 italic text-gray-500 bg-gray-50 rounded-brand">
            (Área de conteúdo principal simulada)
          </div>
        </div>
      </div>
    );
  },
};

export const Mobile: Story = {
  name: "Mobile", 
  parameters: {
    viewport: { defaultViewport: 'mobile' }, 
    nextjs: { navigation: { pathname: '/' } }, 
  },
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const sidebarWrapperRef = useRef<HTMLDivElement>(null);
    const handleClose = () => setIsOpen(false);
    const handleOpen = () => setIsOpen(true); 
    useClickOutside(sidebarWrapperRef, () => { if (isOpen) handleClose(); });

    return (
      <div className="relative min-h-screen bg-brand-background">
        <Header onMenuClick={handleOpen} />

        <div className="min-h-screen bg-brand-background pt-20 p-4 italic text-brand-text-primary/70">
          (Área de conteúdo principal simulada)
        </div>

        {isOpen && (
           <div
             className="fixed inset-0 bg-black/50 z-[55] transition-opacity duration-300" 
             aria-hidden="true"
           />
        )}

        <div ref={sidebarWrapperRef}>
          <Sidebar 
            isOpen={isOpen} 
            onClose={handleClose} 
          />
        </div>
      </div>
    );
  },
};