import React from 'react';

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <div className="theme-toggle">
      <span className="theme-toggle-copy">
        <strong>Appearance</strong>
        <small>{isDark ? 'Dark mode' : 'Light mode'}</small>
      </span>
      <button
        type="button"
        className={`theme-switch ${isDark ? 'dark' : 'light'}`}
        role="switch"
        aria-checked={isDark}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        onClick={onToggle}
      >
        <span className="theme-switch-sun" />
        <span className="theme-switch-moon" />
        <span className="theme-switch-handle" />
      </button>
    </div>
  );
}
