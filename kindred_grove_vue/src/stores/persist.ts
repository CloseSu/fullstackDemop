import type { PiniaPluginContext, StateTree } from 'pinia';

const STORAGE_PREFIX = 'kindred-grove';

function readState(key: string): StateTree | null {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function localStoragePersist({ store }: PiniaPluginContext) {
  const key = `${STORAGE_PREFIX}:${store.$id}`;
  const savedState = readState(key);

  if (savedState) {
    store.$patch(savedState);
  }

  store.$subscribe((_mutation, state) => {
    localStorage.setItem(key, JSON.stringify(state));
  });
}
