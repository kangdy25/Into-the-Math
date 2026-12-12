'use client';

import { useRouter } from 'next/navigation';
import subjects from '@/constants/subject';
import { useLocale } from 'next-intl';

const SubjectBtn = () => {
  const router = useRouter();
  const locale = useLocale();

  return (
    <div className="grid w-full max-w-[440px] grid-cols-2 gap-3 mt-6 mb-40 sm:max-w-[540px] sm:gap-10 min-[54.375rem]:max-w-[830px] min-[54.375rem]:grid-cols-3">
      {subjects.map((subject) => (
        <button
          key={subject.path}
          onClick={() => router.push(subject.path)}
          className="flex min-w-0 min-h-52 flex-col items-center justify-center gap-2 rounded-lg border-2 border-[#d7e1d5] bg-[#fffefa] p-2 text-center text-base text-[#233c30] shadow-[0_6px_20px_-12px_#455f4d55] transition hover:border-[#8eac95] hover:bg-[#f9fcf7] not-dark:focus-visible:outline-2 not-dark:focus-visible:outline-offset-2 not-dark:focus-visible:outline-[#4c735e] sm:min-h-[300px] sm:gap-3 sm:p-3 sm:text-xl dark:border dark:border-white dark:bg-transparent dark:text-white dark:shadow-lg dark:hover:border-blue-400 dark:hover:bg-transparent"
        >
          <img
            src={subject.icon.src}
            alt={subject.name}
            className="size-12 shrink-0 sm:mb-2 sm:size-16"
          />
          <p>{locale === 'en' ? subject.eng : subject.name}</p>
          <span className="text-sm text-[#54655b] sm:text-base dark:text-gray-400">
            {locale === 'en' ? subject.descriptionEng : subject.descriptionKo}
          </span>
        </button>
      ))}
    </div>
  );
};

export default SubjectBtn;
