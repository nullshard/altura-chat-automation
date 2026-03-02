'use client';
import React from 'react';
import Button from '@/app/components/Buttons';
import CardBg from './CardBg';

import { Check } from 'lucide-react';

const plans = [
  {
    key: 'basic',
    name: 'Plan Basic',
    description: 'Plan estándar de suscripción OneSource Premium',
    price: 100,
    features: [
      '500 settings',
      'billing plans chats PerMonth',
      'Gemini 2.5 & 3 Pro Models',
      'Prompt History & Restore',
    ],
  },
  {
    key: 'pro',
    name: 'Plan Pro',
    description: 'Plan pro suscripción OneSource Premium',
    price: 250,
    features: [
      '2,000 settings',
      'billing plans chats PerMonth',
      'Gemini 2.5 & 3 Pro Models',
      'Prompt History & Restore',
    ],
  },
  {
    key: 'enterprise',
    name: 'Plan Enterprise',
    description: 'Plan estándar de suscripción OneSource Premium',
    price: 500,
    features: [
      '5,000 settings',
      'billing plans chats PerMonth',
      'Gemini 2.5 & 3 Pro Models',
      'Prompt History & Restore',
    ],
  },
];

export default function SubscriptionPricing() {
  const [selectedPlan, setSelectedPlan] = React.useState<string | null>('basic');
  return (
    <CardBg className="p-6" id="plans">
      <h2 className="mb-1 text-lg font-space-grotesk font-black">Subscription</h2>
      <p className="mb-6 text-sm text-muted-foreground font-space-grotesk font-black">
        Available Plans
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-2xl bg-[#f4f4f6] p-6 shadow-sm ${selectedPlan === plan.key ? 'border-2 border-emerald-400' : 'border border-transparent'}`}
          >
            <h3 className="text-base font-bold text-[#004b2d]">{plan.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{plan.description}</p>

            <div className="mt-4 flex items-end gap-1 font-space-grotesk">
              <span className="text-3xl font-bold">${plan.price}</span>
              <span className="text-sm text-gray-500">/month</span>
            </div>

            <div className="pl-6">
              <ul className="mt-6 space-y-3 text-sm font-space-grotesk font-semibold  mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <div className="rounded-full border border-[#34c759] p-0.5">
                      <Check className="h-3 w-3 text-[#34c759]" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              disabled={selectedPlan === plan.key}
              className="mt-auto rounded-lg disabled:text-white text-primary-800 bg-emerald-400 py-2 text-sm font-medium transition hover:bg-emerald-500"
            >
              {selectedPlan === plan.key ? 'Current Plan' : 'Subscribe'}
            </Button>
          </div>
        ))}
      </div>
    </CardBg>
  );
}
