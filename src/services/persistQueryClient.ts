// src/lib/persistQueryClient.ts
'use client';

import { persistQueryClient } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { getQueryClient } from '@/services/get-query-client';

if (typeof window !== 'undefined') {
  const localStoragePersister = createSyncStoragePersister({
    storage: window.localStorage,
    key: 'tanstack-persist',
  });

  persistQueryClient({
    queryClient: getQueryClient(),
    persister: localStoragePersister,
    dehydrateOptions: {
      shouldDehydrateQuery: (query) => {
        const [key] = query.queryKey;
        return ['login'].includes(key as string);
      },
    },
  });
}
