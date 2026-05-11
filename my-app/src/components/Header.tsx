'use client';

import { usePathname } from 'next/navigation';
import { Bell, User } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Header() {
  const pathname = usePathname();
  const t = useTranslations('Header');

  // Determine the page title using translations instead of just the pathname
  let pageTitle = t('dashboard');
  if (pathname.includes('/clients')) {
    pageTitle = t('clients');
  } else if (pathname.includes('/settings')) {
    pageTitle = t('settings');
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-6 backdrop-blur-md dark:border-gray-800">
      <h1 className="text-lg font-semibold capitalize text-foreground lg:ml-0 ml-12">
        {pageTitle}
      </h1>

      <div className="flex items-center gap-4">


        <button className="relative p-2 text-gray-500 hover:text-gray-900 transition-colors">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white" />
        </button>

        <div className="flex items-center gap-3 pl-2 border-l ml-2">
          <div className="flex flex-col items-end hidden md:flex">
            <span className="text-sm font-medium text-gray-900">John Doe</span>
            <span className="text-xs text-gray-500">Admin</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
