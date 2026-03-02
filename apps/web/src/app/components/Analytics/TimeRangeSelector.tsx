'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import DateRangePicker from '../Modal/DateRangePicker';

export default function TimeRangeSelector() {
  const { t } = useTranslation();
  const [active, setActive] = useState('XTD');

  const ranges = ['6M', '3M', '30D', '7D'];

  return (
    <div className="flex justify-end mb-6">
      <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm">
        {/* Active Date Range */}
        <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-medium">
          <Calendar className="w-4 h-4" />
          May 1 – May 31, 2025
        </button>

        {/* XTD */}
        <button
          onClick={() => setActive('XTD')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            active === 'XTD'
              ? 'bg-black text-white'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          XTD
        </button>

        {/* Other Ranges */}
        {ranges.map((range) => (
          <button
            key={range}
            onClick={() => setActive(range)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              active === range
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {range}
          </button>
        ))}

        {/* Date Range Picker */}
        <DateRangePicker />
      </div>
    </div>
  );
}
