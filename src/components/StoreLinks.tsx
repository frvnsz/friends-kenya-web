import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import {
  activeStoreLinks,
  DEFAULT_STORE_LINKS,
  parseStoreLinks,
  primaryStoreLink,
  type StoreLinks,
  type StorePlatform,
} from '../lib/storeLinks';
import { Icon } from './Icon';

const StoreLinksContext = createContext<StoreLinks>(DEFAULT_STORE_LINKS);

export function StoreLinksProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState<StoreLinks>(DEFAULT_STORE_LINKS);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error } = await supabase
        .from('app_configs')
        .select('value')
        .eq('key', 'store_links')
        .maybeSingle();
      if (cancelled || error || !data) return;
      setLinks(parseStoreLinks(data.value));
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return <StoreLinksContext.Provider value={links}>{children}</StoreLinksContext.Provider>;
}

export function useStoreLinks(): StoreLinks {
  return useContext(StoreLinksContext);
}

const STORE_META: Record<StorePlatform, { kicker: string; name: string }> = {
  google_play: { kicker: 'Get the app on', name: 'Google Play' },
  app_store: { kicker: 'Download on the', name: 'App Store' },
};

interface StoreButtonsProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  stacked?: boolean;
  className?: string;
}

export function StoreButtons({
  tone = 'light',
  size = 'md',
  stacked = false,
  className = '',
}: StoreButtonsProps) {
  const items = activeStoreLinks(useStoreLinks());
  if (items.length === 0) return null;

  const iconSize = size === 'lg' ? 24 : size === 'sm' ? 18 : 21;

  return (
    <div
      className={`store-badges ${stacked ? 'store-badges--stacked' : ''} ${className}`.trim()}
    >
      {items.map((item, index) => {
        const meta = STORE_META[item.platform];
        return (
          <a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`store-badge store-badge--${tone} store-badge--${size} ${
              index > 0 ? 'store-badge--secondary' : ''
            }`.trim()}
            aria-label={`${meta.kicker} ${meta.name}`}
            data-testid={`store-link-${item.platform}`}
          >
            <Icon name="download" size={iconSize} />
            <span className="store-badge__copy">
              <small>{meta.kicker}</small>
              <strong>{meta.name}</strong>
            </span>
          </a>
        );
      })}
    </div>
  );
}

interface GetAppButtonProps {
  variant?: 'primary' | 'accent' | 'outline' | 'ghost-light';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  label?: string;
}

export function GetAppButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  label = 'Get the app',
}: GetAppButtonProps) {
  const primary = primaryStoreLink(useStoreLinks());
  if (!primary) return null;

  const sizeClass = size === 'sm' ? 'btn--sm' : size === 'lg' ? 'btn--lg' : '';

  return (
    <a
      href={primary.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn--${variant} ${sizeClass} ${fullWidth ? 'btn--full' : ''} ${className}`.trim()}
      data-testid="store-link-primary"
    >
      {label}
      <Icon name="download" size={17} />
    </a>
  );
}
