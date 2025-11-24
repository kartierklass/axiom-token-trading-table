import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { PulsePageClient } from './PulsePageClient';
import { urlParamToTab } from '@/features/tokenTable/utils/tabUrlMapping';

interface PulsePageProps {
  searchParams?: Promise<{ tab?: string }> | { tab?: string };
}

export default async function PulsePage({ searchParams }: PulsePageProps) {
  let tabParam: string | undefined;
  
  if (searchParams) {
    if (searchParams instanceof Promise) {
      const resolved = await searchParams;
      tabParam = resolved?.tab;
    } else {
      tabParam = searchParams.tab;
    }
  }
  
  const initialTab = urlParamToTab(tabParam);

  return (
    <ErrorBoundary>
      <PulsePageClient initialTab={initialTab} />
    </ErrorBoundary>
  );
}
