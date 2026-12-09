'use client';

import { IHTCalculator } from '@/components/tools/IHTCalculator';
import { IntestacyCalculator } from '@/components/tools/IntestacyCalculator';
import { ReviewDateCalculator } from '@/components/tools/ReviewDateCalculator';
import WillWritingCostCalculator from '@/components/tools/WillWritingCostCalculator';
import LPAChecklist from '@/components/tools/LPAChecklist';
import EstateValueCalculator from '@/components/tools/EstateValueCalculator';
import ExecutorChecklist from '@/components/tools/ExecutorChecklist';

const tools: Record<string, React.ComponentType> = {
  iht: IHTCalculator, intestacy: IntestacyCalculator, review: ReviewDateCalculator,
  'will-cost': WillWritingCostCalculator, 'lpa-checklist': LPAChecklist,
  'estate-value': EstateValueCalculator, 'executor-checklist': ExecutorChecklist,
};

export function ToolContent({ id }: { id: string }) {
  const Component = tools[id];
  return Component ? <Component /> : null;
}
