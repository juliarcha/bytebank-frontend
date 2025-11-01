import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Header from './Header';

const meta: Meta<typeof Header> = { 
  title: 'Layout/ProfileDropdown',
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
  
  argTypes: {},
  parameters: { 
     viewport: {
       defaultViewport: 'mobile', 
     },
     layout: 'fullscreen',
     nextjs: {
       appDirectory: true,
       navigation: { pathname: '/' }
     }
   }
};

export default meta;

type Story = StoryObj<typeof Header>; 

export const Default: Story = {
  name: "Default",
  render: () => {

    const mockMenuClick = () => console.log('Clique na story ProfileDropdown no menu.');

    return (
      <Header 
        onMenuClick={mockMenuClick} 
      >
      </Header>
    );
  },
};