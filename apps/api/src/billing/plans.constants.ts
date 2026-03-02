import { Plan } from '@repo/drizzle';

export interface PlanLimits {
  executionsPerMonth: number;
  concurrentExecutions: number;
  price: number; // in cents
  stripePriceId: string | null;
}

export const PLAN_LIMITS: Record<Plan, PlanLimits> = {
  [Plan.FREE]: {
    executionsPerMonth: 100,
    concurrentExecutions: 1,
    price: 0,
    stripePriceId: null,
  },
  [Plan.BASIC]: {
    executionsPerMonth: 1000,
    concurrentExecutions: 3,
    price: 2900, // $29.00
    stripePriceId: process.env.STRIPE_PRICE_BASIC || '',
  },
  [Plan.PREMIUM]: {
    executionsPerMonth: 10000,
    concurrentExecutions: 10,
    price: 9900, // $99.00
    stripePriceId: process.env.STRIPE_PRICE_PREMIUM || '',
  },
  [Plan.ENTERPRISE]: {
    executionsPerMonth: -1, // unlimited
    concurrentExecutions: 50,
    price: 29900, // $299.00
    stripePriceId: process.env.STRIPE_PRICE_ENTERPRISE || '',
  },
};

export const PLAN_FEATURES: Record<Plan, string[]> = {
  [Plan.FREE]: [
    '100 executions per month',
    '1 concurrent execution',
    'Basic analytics',
    'Community support',
  ],
  [Plan.BASIC]: [
    '1,000 executions per month',
    '3 concurrent executions',
    'Advanced analytics',
    'Email support',
    'Custom data sources',
  ],
  [Plan.PREMIUM]: [
    '10,000 executions per month',
    '10 concurrent executions',
    'Premium analytics',
    'Priority support',
    'Custom integrations',
    'Advanced security',
  ],
  [Plan.ENTERPRISE]: [
    'Unlimited executions',
    '50 concurrent executions',
    'Enterprise analytics',
    '24/7 dedicated support',
    'Custom SLA',
    'Advanced security & compliance',
    'Dedicated account manager',
  ],
};
