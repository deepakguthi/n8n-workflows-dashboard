import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading,
  disabled,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'background-color: var(--primary); color: var(--primary-foreground); border: none; hover: { opacity: 0.9 }',
    secondary: 'background-color: var(--secondary); color: var(--secondary-foreground); border: none; hover: { background-color: var(--muted) }',
    outline: 'background-color: transparent; border: 1px solid var(--border); color: var(--foreground); hover: { background-color: var(--accent) }',
    ghost: 'background-color: transparent; color: var(--foreground); border: none; hover: { background-color: var(--accent) }',
  };

  const sizes = {
    sm: 'padding: 0.5rem 0.75rem; font-size: 0.875rem',
    md: 'padding: 0.625rem 1rem; font-size: 0.875rem',
    lg: 'padding: 0.75rem 1.5rem; font-size: 1rem',
  };

  // Since I don't have tailwind yet, I'll use inline styles for now but structure them better
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius)',
    fontWeight: 500,
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    border: 'none',
    opacity: disabled || isLoading ? 0.6 : 1,
    gap: '0.5rem',
    ...getVariantStyles(variant),
    ...getSizeStyles(size),
  };

  function getVariantStyles(v: string): React.CSSProperties {
    switch (v) {
      case 'primary': return { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' };
      case 'secondary': return { backgroundColor: 'var(--secondary)', color: 'var(--secondary-foreground)' };
      case 'outline': return { backgroundColor: 'transparent', border: '1px solid var(--border)', color: 'var(--foreground)' };
      case 'ghost': return { backgroundColor: 'transparent', color: 'var(--foreground)' };
      default: return {};
    }
  }

  function getSizeStyles(s: string): React.CSSProperties {
    switch (s) {
      case 'sm': return { padding: '0.4rem 0.8rem', fontSize: '0.8rem' };
      case 'md': return { padding: '0.6rem 1.2rem', fontSize: '0.9rem' };
      case 'lg': return { padding: '0.8rem 1.6rem', fontSize: '1rem' };
      default: return {};
    }
  }

  return (
    <button style={style} disabled={disabled || isLoading} {...props}>
      {isLoading && (
        <svg style={{ animation: 'spin 1s linear infinite', width: '1rem', height: '1rem' }} viewBox="0 0 24 24">
          <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
};
