import Header from '@/components/ui/header/Header';
import SubjectBtn from '@/components/ui/layout/SubjectButton';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('main');

  return (
    <div
      className="w-full min-h-screen h-full bg-[radial-gradient(ellipse_85%_42rem_at_top,#e4eee2_0%,transparent_75%),linear-gradient(#f8f7f0,#f3f4ed)] dark:bg-[radial-gradient(circle,_#64696f_0%,_#101012_25%,_#000000_47%,_#222222_91%,_#000000_100%)]"
    >
      <Header isHome />
      <div className="flex flex-col items-center gap-16 m-5 dark:text-white">
        <h1 className="mt-36 text-center text-5xl leading-[1.25] font-bold text-[#233c30] sm:text-7xl dark:text-white">
          Into the Mathematics
        </h1>
        <p className="w-full max-w-[900px] text-lg leading-10 font-extralight text-[#43564c] sm:text-xl dark:text-white">
          <b className="font-bold text-[#35634b] dark:text-indigo-500">{t('title')}</b>
          {t('paragraph')}
        </p>
        <SubjectBtn />
      </div>
    </div>
  );
}
