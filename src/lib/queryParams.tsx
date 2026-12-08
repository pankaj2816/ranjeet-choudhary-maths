'use client';

import React, { createContext, Suspense, useContext, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';

/**
 * Reading the URL query (?class=11, ?id=…) with useSearchParams makes a static
 * page render only an empty placeholder at build time, so search engines see
 * no content. QueryParamsBoundary renders the page with empty query values at
 * build time (full content in the HTML), then with the real values in the
 * browser. Components read the query with useQuery() instead.
 */
const EMPTY = new URLSearchParams();
const QueryCtx = createContext<URLSearchParams>(EMPTY);

export const useQuery = () => useContext(QueryCtx);

function WithParams({ children }: { children: React.ReactNode }) {
  const params = useSearchParams();
  const key = params.toString();
  const value = useMemo(() => new URLSearchParams(key), [key]);
  return <QueryCtx.Provider value={value}>{children}</QueryCtx.Provider>;
}

export function QueryParamsBoundary({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<QueryCtx.Provider value={EMPTY}>{children}</QueryCtx.Provider>}>
      <WithParams>{children}</WithParams>
    </Suspense>
  );
}
