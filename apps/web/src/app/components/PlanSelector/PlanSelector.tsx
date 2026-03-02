'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

type PlanType = 'Basic' | 'Pro' | 'Enterprise';

interface PlanSelectorProps {
  selectedPlan: PlanType;
  onPlanChange: (plan: PlanType) => void;
  className?: string;
}

const PlanSelector: React.FC<PlanSelectorProps> = ({
  selectedPlan,
  onPlanChange,
  className,
}) => {
  const plans: PlanType[] = ['Basic', 'Pro', 'Enterprise'];

  return (
    <div
      className={twMerge(
        'inline-flex items-center gap-4 pl-4 pr-2 py-2 bg-[#f1f1f1] rounded-xl',
        className
      )}
    >
      <span className="text-gray-700 font-medium text-base">
        Simulate Plan:
      </span>

      <div className="flex items-center gap-2">
        {plans.map((plan) => {
          const isActive = selectedPlan === plan;

          return (
            <button
              key={plan}
              onClick={() => onPlanChange(plan)}
              className={twMerge(
                'px-5 py-2 text-base font-medium rounded-lg transition-all duration-200 cursor-pointer border-[1.5px]',
                isActive
                  ? 'bg-surface text-text border-gray-300'
                  : 'text-gray-600 border-transparent hover:bg-gray-200/50'
              )}
            >
              {plan}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlanSelector;
