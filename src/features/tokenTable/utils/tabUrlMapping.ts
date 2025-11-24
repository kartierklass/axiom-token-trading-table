import type { TokenTab } from '../types/token.types';

export function urlParamToTab(urlParam: string | undefined | null): TokenTab {
  if (!urlParam) {
    return 'newPairs';
  }

  const mapping: Record<string, TokenTab> = {
    'new-pairs': 'newPairs',
    'final-stretch': 'finalStretch',
    'migrated': 'migrated',
  };

  return mapping[urlParam.toLowerCase()] || 'newPairs';
}

export function tabToUrlParam(tab: TokenTab): string {
  const mapping: Record<TokenTab, string> = {
    newPairs: 'new-pairs',
    finalStretch: 'final-stretch',
    migrated: 'migrated',
  };

  return mapping[tab];
}
