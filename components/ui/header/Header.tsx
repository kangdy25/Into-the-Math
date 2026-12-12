'use client';

import { useState, useEffect } from 'react';
import { blackLogo, whiteLogo } from '@/constants/icons';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import HeaderButton from './HeaderButton';

interface HeaderProps {
  isHome?: boolean;
  isMobile?: boolean;
  isSidebarOpen?: boolean;
  toggleSidebar?: () => void;
}

const Header = ({
  isHome,
  isMobile,
  isSidebarOpen,
  toggleSidebar,
}: HeaderProps) => {
  const router = useRouter();

  // 헤더에서 사용할 다크모드 구현
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const storedTheme =
      (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    setTheme(storedTheme);
    document.documentElement.classList.add(storedTheme);
  }, []);

  return (
    <div
      className={clsx(
        'fixed top-0 left-0 z-10 flex h-16 w-full items-center justify-between border-b px-7 py-10 dark:border-gray-400 dark:bg-black dark:text-white',
        isHome
          ? 'border-[#d7e1d5] bg-[#f9f9f3] text-[#365448]'
          : 'border-gray-700 bg-white text-black',
      )}
    >
      <div className="flex gap-1 sm:gap-4 items-center">
        {/* 햄버거 버튼 - 모바일에서만 표시 */}
        {isMobile && toggleSidebar && (
          <button
            onClick={toggleSidebar}
            className=" rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label={isSidebarOpen ? '사이드바 닫기' : '사이드바 열기'}
          >
            {isSidebarOpen ? (
              <X size={24} className="text-gray-700 dark:text-gray-300" />
            ) : (
              <Menu size={24} className="text-gray-700 dark:text-gray-300" />
            )}
          </button>
        )}
        {/* Logo */}
        <div className="flex items-center">
          <img
            className="size-12 sm:size-14 p-0 m-0"
            src={theme === 'light' ? blackLogo.src : whiteLogo.src}
            alt="logo"
          />
          <h3
            className={clsx(
              'cursor-pointer text-xl font-bold sm:text-2xl dark:text-white',
              isHome ? 'text-[#233c30]' : 'text-gray-700',
            )}
            onClick={() => router.push('/')}
          >
            Into the Math
          </h3>
        </div>
      </div>
      <HeaderButton theme={theme} setTheme={setTheme} isHome={isHome} />
    </div>
  );
};

export default Header;
