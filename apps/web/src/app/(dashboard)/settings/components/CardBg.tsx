import React from 'react';

interface CardBgProps {
  className?: string; // The '?' makes it optional
  children: React.ReactNode;
  id?: string; // The '?' makes it optional
}

export default function CardBg({ className = '', children, id = '' }: CardBgProps) {
  return (
    <section
      id={id}
      className={`${className} bg-white p-4 border border-black/20 rounded-lg`.trim()}
    >
      {children}
    </section>
  );
}
