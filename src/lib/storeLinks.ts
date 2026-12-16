export type StorePlatform = 'google_play' | 'app_store';

export interface StoreLink {
  enabled: boolean;
  url: string;
}

export interface StoreLinks {
  googlePlay: StoreLink;
  appStore: StoreLink;
}

export const DEFAULT_STORE_LINKS: StoreLinks = {
  googlePlay: {
    enabled: true,
    url: 'https://play.google.com/store/apps/details?id=com.friendskenya.app',
  },
  appStore: {
    enabled: false,
    url: '',
  },
};

function isHttpsUrl(value: string): boolean {
  if (!value.startsWith('https://')) return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

const DISABLED_STORE: StoreLink = { enabled: false, url: '' };

function parseEntry(raw: unknown): StoreLink {
  if (!raw || typeof raw !== 'object') return DISABLED_STORE;
  const entry = raw as { enabled?: unknown; url?: unknown };
  const url = typeof entry.url === 'string' ? entry.url.trim() : '';
  if (!isHttpsUrl(url)) {
    return DISABLED_STORE;
  }
  return { enabled: entry.enabled === true, url };
}

export function parseStoreLinks(value: unknown): StoreLinks {
  if (!value || typeof value !== 'object') return DEFAULT_STORE_LINKS;
  const raw = value as { google_play?: unknown; app_store?: unknown };
  return {
    googlePlay: parseEntry(raw.google_play),
    appStore: parseEntry(raw.app_store),
  };
}

export function activeStoreLinks(links: StoreLinks): { platform: StorePlatform; url: string }[] {
  const active: { platform: StorePlatform; url: string }[] = [];
  if (links.googlePlay.enabled && links.googlePlay.url) {
    active.push({ platform: 'google_play', url: links.googlePlay.url });
  }
  if (links.appStore.enabled && links.appStore.url) {
    active.push({ platform: 'app_store', url: links.appStore.url });
  }
  return active;
}

export function primaryStoreLink(
  links: StoreLinks
): { platform: StorePlatform; url: string } | null {
  return activeStoreLinks(links)[0] ?? null;
}
