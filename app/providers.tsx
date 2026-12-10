'use client';

import { setupListeners } from '@reduxjs/toolkit/query';
import { PropsWithChildren, ReactElement, useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { AppStore, createStore } from '@app/data-access/store';

/**
 * The store is created per provider instance rather than as a module singleton, so server
 * renders do not share cache state between requests.
 */
export function Providers({ children }: PropsWithChildren): ReactElement {
  const storeRef = useRef<AppStore | undefined>(undefined);

  if (!storeRef.current) {
    storeRef.current = createStore();
  }

  useEffect(() => setupListeners(storeRef.current!.dispatch), []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
