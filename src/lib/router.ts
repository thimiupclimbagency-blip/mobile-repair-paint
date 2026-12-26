import { useEffect, useState, useCallback } from 'react';

export interface RouteState {
  pathname: string;
  hash: string;
  search: string;
}

function getLocationState(): RouteState {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '', search: '' };
  }
  const rawPath = window.location.pathname || '/';
  const normalized = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : '/';
  return {
    pathname: normalized,
    hash: window.location.hash || '',
    search: window.location.search || '',
  };
}

export function navigateTo(href: string, replace = false): void {
  if (typeof window === 'undefined') return;

  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('sms:') ||
    href.startsWith('mailto:')
  ) {
    window.location.href = href;
    return;
  }

  const [pathAndSearch, hashPart] = href.split('#');
  const hash = hashPart ? `#${hashPart}` : '';
  const targetUrl = pathAndSearch ? `${pathAndSearch}${hash}` : `${window.location.pathname}${hash}`;

  const currentPath = window.location.pathname.length > 1 ? window.location.pathname.replace(/\/+$/, '') : '/';
  const [rawTargetPath] = (pathAndSearch || currentPath).split('?');
  const normalizedTargetPath = rawTargetPath.length > 1 ? rawTargetPath.replace(/\/+$/, '') : '/';

  if (replace) {
    window.history.replaceState({}, '', targetUrl);
  } else {
    window.history.pushState({}, '', targetUrl);
  }

  window.dispatchEvent(new PopStateEvent('popstate'));

  // Handle smooth hash scroll or reset to top
  if (hash) {
    const id = hash.slice(1);
    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (normalizedTargetPath !== currentPath) {
      window.setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  } else if (normalizedTargetPath !== currentPath) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function useRouter() {
  const [route, setRoute] = useState<RouteState>(getLocationState);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getLocationState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((href: string, replace = false) => {
    navigateTo(href, replace);
  }, []);

  return { ...route, navigate };
}
