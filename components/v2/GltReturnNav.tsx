'use client';

import { useEffect, useState } from 'react';

const GLT = 'https://glt-app-design-preview.james-kerski.chatgpt.site/native-home.html?build=23';

/** Only the GLT app entry enables this bar. Keep it through quiz route changes. */
export function GltReturnNav() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fromApp = new URLSearchParams(window.location.search).get('gltApp') === '1';
    let remembered = false;
    try {
      if (fromApp) window.sessionStorage.setItem('glt-app-navigation', '1');
      remembered = window.sessionStorage.getItem('glt-app-navigation') === '1';
    } catch { /* The initial entry still works when browser storage is unavailable. */ }
    setEnabled(fromApp || remembered);
  }, []);

  if (!enabled) return null;
  return <>
    <div aria-hidden="true" style={{ height: 76 }} />
    <nav aria-label="GLT navigation" style={{ position: 'fixed', zIndex: 1000, bottom: 0, left: 0, right: 0, display: 'flex', padding: '6px 12px calc(6px + env(safe-area-inset-bottom))', borderTop: '1px solid #536537', background: 'linear-gradient(#1b201b,#060706)', color: '#f0f5ee' }}>
      {([
        ['‹', 'Back to GLT', 'home'],
        ['⌂', 'Home', 'home'],
        ['☰', 'Menu', 'menu'],
      ] as const).map(([icon, label, route]) => <a key={label} href={`${GLT}#/${route}`} style={{ flex: 1, display: 'flex', minHeight: 48, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2, color: label === 'Home' ? '#b0ff36' : 'inherit', textDecoration: 'none', font: '600 13px Arial, sans-serif' }}>
        <span aria-hidden="true" style={{ fontSize: 26, lineHeight: 1 }}>{icon}</span>{label}
      </a>)}
    </nav>
  </>;
}
