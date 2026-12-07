const memoryFallback = new Map<string, string>();

const hasLocalStorage = (): boolean => {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
};

const AsyncStorage = {
  async getItem(key: string): Promise<string | null> {
    if (hasLocalStorage()) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return memoryFallback.get(key) ?? null;
      }
    }
    return memoryFallback.get(key) ?? null;
  },

  async setItem(key: string, value: string): Promise<void> {
    if (hasLocalStorage()) {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch {
        memoryFallback.set(key, value);
        return;
      }
    }
    memoryFallback.set(key, value);
  },

  async removeItem(key: string): Promise<void> {
    if (hasLocalStorage()) {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch {
        memoryFallback.delete(key);
        return;
      }
    }
    memoryFallback.delete(key);
  },

  async clear(): Promise<void> {
    if (hasLocalStorage()) {
      try {
        window.localStorage.clear();
      } catch {
        // ignore
      }
    }
    memoryFallback.clear();
  },

  async getAllKeys(): Promise<string[]> {
    if (hasLocalStorage()) {
      try {
        return Object.keys(window.localStorage);
      } catch {
        return Array.from(memoryFallback.keys());
      }
    }
    return Array.from(memoryFallback.keys());
  },
};

export default AsyncStorage;
