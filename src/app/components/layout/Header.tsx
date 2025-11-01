'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import UserAvatar from '../icons/UserAvatar';
import Logo from '../icons/Logo';
import HamburgerIcon from '../icons/HamburgerIcon';
import { ProfileDropdown } from './ProfileDropdown';
import { useClickOutside } from '@/hooks/useClickOutside';

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const [isProfileOpen, setProfileOpen] = useState(false);
  const profileDropdownRef = useRef(null);

  useClickOutside(profileDropdownRef, () => setProfileOpen(false));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-brand-primary-dark h-16">
      
      <div className="hidden md:block">
        <Link href="/" aria-label="Página Inicial">
          <Logo className="h-8 w-auto" />
        </Link>
      </div>
      
      <div className="md:hidden">
        <button onClick={onMenuClick} className="p-1">
          <HamburgerIcon className="w-8 h-8 text-brand-text-red-highlight" />
        </button>
      </div>

      <div className="flex items-center mt-1 space-x-4">
        <span className="hidden md:block text-small text-brand-text-secondary">
          Joana da Silva Oliveira
        </span>
        
        <div className="relative" ref={profileDropdownRef}>
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="w-10 h-10 rounded-full"
            aria-label="Abrir menu do perfil"
          >
            <UserAvatar className="w-full h-full" />
          </button>

          {isProfileOpen && (
            <ProfileDropdown onClose={() => setProfileOpen(false)} />
          )}
        </div>
      </div>
      
    </header>
  );
};

export default Header;