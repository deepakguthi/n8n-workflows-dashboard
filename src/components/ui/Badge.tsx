import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'success';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default' }) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '9999px',
    padding: '0.2rem 0.6rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    width: 'fit-content'
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    default: { backgroundColor: 'var(--secondary)', color: 'var(--secondary-foreground)' },
    outline: { border: '1px solid var(--border)', color: 'var(--foreground)' },
    success: { backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', border: '1px solid rgba(34, 197, 94, 0.2)' }
  };

  return (
    <div style={{ ...baseStyle, ...variantStyles[variant] }}>
      {children}
    </div>
  );
};
