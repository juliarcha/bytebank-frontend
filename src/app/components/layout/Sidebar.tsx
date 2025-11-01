'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CloseIcon from '../icons/CloseIcon';

const menuItems = [
  { name: 'Início', href: '/' },
  { name: 'Transações', href: '/transactions' },
  { name: 'Investimentos', href: '#' },
  { name: 'Outros serviços', href: '#' },
];

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const pathname = usePathname();

  return (
    <aside
      className={`
      bg-brand-background p-6 shadow-lg 
      fixed left-0 w-64 h-full
      transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}

      top-0
      z-[60]

      md:flex md:flex-col md:w-64 md:bg-white md:rounded-brand md:shadow-md md:p-6 md:translate-x-0
      md:sticky md:self-start
      md:top-24
      md:h-[calc(100vh-theme(space.24)-theme(space.8))]
      md:z-auto
    `}
    >
      <div className="md:hidden flex justify-end mb-4">
        <button onClick={onClose} className="p-1">
          <CloseIcon className="w-8 h-8 text-brand-text-green-highlight" />
        </button>
      </div>

      <nav className="flex-1">
        <div className="flex flex-col">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} onClick={onClose} className="flex justify-center">
                <div
                  className={`
                    w-4/5 text-center py-4 text-body border-b transition-all duration-300
                    ${
                      isActive
                        ? 'font-semibold text-brand-text-green-highlight border-brand-text-green-highlight'
                        : 'text-brand-text-primary border-brand-text-primary/20 hover:text-brand-text-green-highlight hover:border-brand-text-green-highlight'
                    }
                  `}
                >
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;