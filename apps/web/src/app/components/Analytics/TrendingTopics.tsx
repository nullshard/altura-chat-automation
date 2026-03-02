'use client';

import { useState } from 'react';
import { TrendingTopic, TrendDataPoint } from '@/types/analytics';
import { HelpCircle } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import Button from '../Buttons';
import StatTooltip from '../common/StatToolTip';

interface TrendingTopicsProps {
  topics: TrendingTopic[];
  trendData: TrendDataPoint[];
}

export default function TrendingTopics({ topics, trendData }: TrendingTopicsProps) {
  const [activeTab, setActiveTab] = useState('Account Login');
  const [activeTimeRange, setActiveTimeRange] = useState('Month');

  const navigationTabs = [
    'Pricing & Plans',
    'Technical Support',
    'Account Login',
    'API Documentation',
    'Refunds',
  ];

  const timeRanges = ['Day', 'Week', 'Month', 'Year'];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-900">Trending Topics</h3>
        <StatTooltip content="These are the trending topics based on user interactions." />
      </div>
      {/* Navigation Tabs */}
      <div className="bg-blue-50 rounded-xl p-1 mb-6">
        <div className="flex items-center gap-1">
          {navigationTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-3 text-sm rounded-lg transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'text-gray-900 bg-white shadow-sm font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Time Period Selector */}
      <div className="bg-blue-50 rounded-xl p-1 mb-6">
        <div className="flex items-center gap-1">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => setActiveTimeRange(range)}
              className={`flex-1 px-6 py-3 text-sm rounded-lg transition-colors cursor-pointer ${
                activeTimeRange === range
                  ? 'text-gray-900 bg-white shadow-sm font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Wave Chart */}
      <div className="h-32 mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0.15} />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={2}
              fill="url(#trendGradient)"
              dot={false}
              activeDot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {topics.map((topic, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{topic.name}</span>
              <span className="text-sm font-semibold text-gray-900">{topic.value}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${topic.value}%`,
                  background:
                    index % 2 === 0
                      ? 'linear-gradient(to right, #22c55e, #16a34a)'
                      : 'linear-gradient(to right, #86efac, #22c55e)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
