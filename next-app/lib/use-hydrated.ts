import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** False on the server and during hydration, true afterwards. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
