'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setActiveTab, selectActiveTab } from '@/features/tokenTable/store/tokenTableSlice';
import { tabToUrlParam } from '@/features/tokenTable/utils/tabUrlMapping';
import { TokenTable } from '@/features/tokenTable/components/TokenTable';
import type { TokenTab } from '@/features/tokenTable/types/token.types';

interface PulsePageClientProps {
  initialTab: TokenTab;
}

export function PulsePageClient({ initialTab }: PulsePageClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector(selectActiveTab);

  useEffect(() => {
    if (activeTab !== initialTab) {
      dispatch(setActiveTab(initialTab));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const urlParam = tabToUrlParam(activeTab);
    
    try {
      const currentUrl = new URL(window.location.href);
      const currentParam = currentUrl.searchParams.get('tab');

      if (currentParam !== urlParam) {
        router.replace(`${pathname}?tab=${urlParam}`, { scroll: false });
      }
    } catch (error) {
      console.warn('Failed to parse current URL, updating directly:', error);
      router.replace(`${pathname}?tab=${urlParam}`, { scroll: false });
    }
  }, [activeTab, pathname, router]);

  return <TokenTable />;
}
