'use client';

import * as Popover from '@radix-ui/react-popover';
import { Calendar } from 'lucide-react';
import { DateRange, DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { useState } from 'react';

import 'react-day-picker/dist/style.css';

export default function DateRangePicker() {
  const [range, setRange] = useState<DateRange | undefined>(undefined);

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
          <Calendar className="w-4 h-4" />
          {range?.from && range?.to
            ? `${format(range.from, 'MMM d')} – ${format(range.to, 'MMM d, yyyy')}`
            : 'Date range'}
        </button>
      </Popover.Trigger>

      <Popover.Content
        align="end"
        sideOffset={8}
        className="z-50 w-auto rounded-xl border border-gray-200 bg-white p-4 shadow-lg"
      >
        <DayPicker
          mode="range"
          selected={range}
          onSelect={(range) => setRange(range)}
          numberOfMonths={1}
          className="text-sm"
          classNames={{
            months: 'flex gap-4',
            caption: 'flex justify-center relative mb-2',
            nav: 'flex items-center gap-1',
            table: 'border-collapse',
            head_cell: 'text-gray-400 font-medium text-xs',
            day: 'h-8 w-8 rounded-md hover:bg-gray-100',
            day_selected: 'bg-black text-white hover:bg-black',
            day_range_middle: 'bg-gray-100',
          }}
        />

        {/* Footer */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => setRange(undefined)}
            className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900"
          >
            Clear
          </button>
          <Popover.Close asChild>
            <button className="px-4 py-1.5 bg-black text-white rounded-lg text-sm">Apply</button>
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}
