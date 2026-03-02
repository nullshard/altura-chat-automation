'use client';

import { useState } from 'react';
import Switch from '@/app/components/Switches/ToggleSwitch';
import CardBg from './CardBg';

export function Notifications() {
  const [enabled, setEnabled] = useState(true);

  return (
    <CardBg>
      <h2 className="text-xl font-space-grotesk font-bold text-black mb-4">Notifications</h2>
      <CardBg className="!px-8 !py-2">
        <div className="flex items-center justify-between border border-gray-100 rounded-lg">
          <div>
            <p className="text-sm font-bold text-black">Email Notifications</p>
            <p className="text-xs text-gray-500">Receive updates and alerts via email.</p>
          </div>

          {/* Custom Toggle */}
          <Switch enabled={enabled} onChange={() => setEnabled(!enabled)} />
        </div>
      </CardBg>
    </CardBg>
  );
}
