import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Github, Languages, Moon, Sun } from 'lucide-react'; // lucide-react 아이콘 사용
import clsx from 'clsx';

interface HeaderButtonProps {
  isHome?: boolean;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

const HeaderButton = ({ isHome, theme, setTheme }: HeaderButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const themeLabel =
    theme === 'light'
      ? (locale === 'en' ? 'Dark Mode' : '다크 모드')
      : (locale === 'en' ? 'Light Mode' : '라이트 모드');
  const homeButtonClass =
    isHome &&
    'not-dark:grid not-dark:size-10 not-dark:place-items-center not-dark:rounded-lg not-dark:hover:bg-[#e9f0e6] not-dark:focus-visible:outline-2 not-dark:focus-visible:outline-offset-2 not-dark:focus-visible:outline-[#4c735e]';

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
  };

  const toggleLanguage = () => {
    // 현재 locale이 'en'이면 'ko'로, 'ko'면 'en'으로 전환
    const newLocale = locale === 'en' ? 'ko' : 'en';
    localStorage.setItem('language', newLocale);

    // 현재 경로에서 locale 부분만 변경하여 새 URL로 이동
    // URL 구조가 /[locale]/[...rest] 형태인 경우 적용
    const pathWithoutLocale = pathname.replace(`/${locale}`, '');
    const newPath = `/${newLocale}${pathWithoutLocale || ''}`;

    router.push(newPath);
  };

  const visitGithub = () => {
    window.open('https://github.com/kangdy25/Into-the-Math');
  };

  return (
    <div>
      {/* 홈 버튼 */}
      <div
        className={clsx(
          'flex gap-4 text-lg sm:gap-7',
          isHome && 'not-dark:gap-1.5 not-dark:sm:gap-2',
        )}
      >
        {/* 번역 버튼 */}
        <div className="relative group">
          <button
            className={clsx('w-full cursor-pointer', homeButtonClass)}
            onClick={toggleLanguage}
            aria-label={locale === 'en' ? '한국어로 전환' : 'Switch to English'}
          >
            <Languages />
          </button>
          <span className="absolute w-auto min-w-max left-1/2 -translate-x-1/2 top-full mt-2 hidden group-hover:block rounded bg-gray-800 text-white text-xs px-2 py-1 z-20">
            {locale === 'en' ? '한국어로 전환' : 'Switch to English'}
          </span>
        </div>

        {/* 다크모드 버튼 */}
        <div className="relative group">
          <button
            onClick={toggleTheme}
            className={clsx(
              'w-full cursor-pointer rounded-full text-xl transition dark:bg-gray-800',
              homeButtonClass,
            )}
            aria-label={themeLabel}
          >
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <span className="absolute w-auto min-w-max left-1/2 -translate-x-1/2 top-full mt-2 hidden group-hover:block rounded bg-gray-800 text-white text-xs px-2 py-1 z-20">
            {themeLabel}
          </span>
        </div>

        {/* Github 버튼 */}
        <div className="relative hidden sm:block group">
          <button
            className={clsx('w-full cursor-pointer', homeButtonClass)}
            onClick={visitGithub}
            aria-label="Github"
          >
            <Github />
          </button>
          <span className="absolute w-auto min-w-max left-1/2 -translate-x-1/2 top-full mt-2 hidden group-hover:block rounded bg-gray-800 text-white text-xs px-2 py-1 z-20">
            {locale === 'en' ? 'Visit to Github' : 'Github 방문하기'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeaderButton;
