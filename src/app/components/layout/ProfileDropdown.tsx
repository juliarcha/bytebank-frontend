'use client';

import Link from 'next/link';
import UserAvatar from '../icons/UserAvatar';

const menuItems = [
  { name: 'Seu perfil', href: '#' },
  { name: 'Configurações', href: '#' },
  { name: 'Central de ajuda', href: '#' },
  { name: 'Sair', href: '#' },
];

interface ProfileDropdownProps {
  onClose: () => void;
}

export const ProfileDropdown = ({ onClose }: ProfileDropdownProps) => {
  return (
    <div
      className="
        absolute top-full right-0 mt-1.5 w-72 bg-brand-primary-light shadow-lg rounded-brand z-[51] p-6
      "
    >
      <div className="flex flex-col items-center pb-4 border-b border-brand-text-primary/20">
        <UserAvatar className="w-24 h-24" />
        <button className="text-small font-semibold text-brand-text-red-highlight hover:text-brand-text-red-highlight/80 mt-3">
          Alterar foto
        </button>

        <div className="text-center mt-4">
          <p className="font-semibold text-body text-brand-text-primary">
            Joana da Silva Oliveira
          </p>
          <div className="text-small text-brand-text-primary/70 mt-2">
            <span>Ag. 0001</span>
            <span className="mx-2">|</span>
            <span>Conta 12345-6</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 mt-4">
        <div className="flex flex-col">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="flex justify-center"
            >
              <div
                className={`
                  w-4/5 text-center py-4 text-body transition-all duration-300
                  text-brand-text-primary border-brand-text-primary/20 
                  hover:text-brand-text-green-highlight hover:border-brand-text-green-highlight
                `}
              >
                {item.name}
              </div>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
};