'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Container } from '@/shared/components/layout/Container';
import { PageHeader } from '@/shared/components/layout/PageHeader';
import { useAppSelector } from '@/store/hooks';
import { selectActiveTab } from '../store/tokenTableSlice';
import { PulseTopBar } from './PulseTopBar';
import { TokenTabs } from './TokenTabs';
import { TokenTableControls } from './TokenTableControls';
import { TokenTableHeader } from './TokenTableHeader';
import { TokenTableBody } from './TokenTableBody';
import { TokenDetailsModal } from './TokenDetailsModal';
import { LiveUpdateIndicator } from './LiveUpdateIndicator';
import { useTokenData } from '../hooks/useTokenData';
import { useWebSocketMock } from '../hooks/useWebSocketMock';
import type { Token } from '../types/token.types';

export function TokenTable() {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);
  
  const activeTab = useAppSelector(selectActiveTab);

  const { data: tokens, isLoading, isError, error } = useTokenData(activeTab);

  const handleWebSocketTick = useCallback((timestamp: number) => {
    setLastUpdatedAt(timestamp);
  }, []);

  useWebSocketMock(activeTab, handleWebSocketTick);

  const errorMessage =
    error instanceof Error ? error.message : isError ? 'Failed to load tokens' : undefined;

  const handleShowDetails = (token: Token) => {
    setSelectedToken(token);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = (open: boolean) => {
    setIsDetailsOpen(open);
    if (!open) {
      setSelectedToken(null);
    }
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setHasScrolled(scrollContainerRef.current.scrollTop > 4);
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Container>
      <PulseTopBar isLive={true} />
      
      <PageHeader
        title="Token Discovery"
        description="A pixel-perfect clone of Axiom Trade Pulse token discovery table"
      />
      <div className="w-full">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
          <div className="flex-1 min-w-0">
            <TokenTabs />
          </div>
          <div className="flex flex-shrink-0 items-center gap-4 self-start sm:self-center">
            <LiveUpdateIndicator lastUpdatedAt={lastUpdatedAt} />
            <TokenTableControls />
          </div>
        </div>
        <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
          <div className="inline-block min-w-full rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
            <div
              ref={scrollContainerRef}
              className="max-h-[600px] overflow-y-auto"
              style={{ scrollBehavior: 'smooth' }}
            >
              <table className="w-full border-collapse min-w-[640px] sm:min-w-0">
                <TokenTableHeader hasScrolled={hasScrolled} />
                <TokenTableBody
                  tokens={tokens}
                  isLoading={isLoading}
                  hasError={isError}
                  errorMessage={errorMessage}
                  onShowDetails={handleShowDetails}
                  selectedTokenId={selectedToken?.id}
                />
              </table>
            </div>
          </div>
        </div>
      </div>

      <TokenDetailsModal
        token={selectedToken}
        open={isDetailsOpen}
        onOpenChange={handleCloseDetails}
      />
    </Container>
  );
}
