import React from 'react';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  return (
    <div style={{
      backgroundColor: 'var(--card)',
      color: 'var(--card-foreground)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border)',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      ...style
    }}>
      {children}
    </div>
  );
};
