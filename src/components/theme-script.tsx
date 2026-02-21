'use client';

export function ThemeScript() {
  const script = `
    (function() {
      try {
        var stored = localStorage.getItem('theme-storage');
        var theme = stored ? JSON.parse(stored).state.theme : 'dark';
        if (theme === 'system') {
          theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.documentElement.classList.add(theme);
      } catch (e) {
        document.documentElement.classList.add('dark');
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
