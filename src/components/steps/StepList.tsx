import type { Step } from '../../types';
import { StepItem } from './StepItem';
import { getNextStep } from '../../lib/utils';

interface StepListProps {
  steps: Step[];
}

export function StepList({ steps }: StepListProps) {
  const nextStep = getNextStep(steps);
  const sortedSteps = [...steps].sort((a, b) => a.order_index - b.order_index);

  if (steps.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No steps yet. Add your first step to get started.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedSteps.map((step) => (
        <StepItem
          key={step.id}
          step={step}
          isNextStep={nextStep?.id === step.id}
        />
      ))}
    </div>
  );
}
