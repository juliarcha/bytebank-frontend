import type { Preview } from '@storybook/react';
import { League_Spartan } from 'next/font/google';
import React, { useEffect } from 'react';
import { Toaster } from 'sonner';

import '../src/app/globals.css';

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  decorators: [
    (Story) => {
      useEffect(() => {
        const root = document.documentElement; 
        
        root.classList.add(leagueSpartan.variable);

        return () => {
          root.classList.remove(leagueSpartan.variable);
        };
      }, []);

      return (
        <div className="font-sans">
          <Toaster richColors position="top-right" />
          <Story />
        </div>
      )
    },
  ],
};

export default preview;