import React from 'react';

const HelloUser = ({ name, subtitle }: { name?: string; subtitle?: string }) => {
  return (
    <div>
      <p className="font-bold text-2xl font-space-grotesk">Hola, {name ? name : 'Carlos'} 👋🏻</p>
      <p className="text-xs">{subtitle ? subtitle : 'Subtitle Goes Here'}</p>
    </div>
  );
};

export default HelloUser;
