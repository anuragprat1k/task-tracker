import { useState } from 'react';
import type { Step, StepStatus } from '../../types';
import { getStatusColor, getStatusLabel, formatDate } from '../../lib/utils';
import { useUpdateStep, useDeleteStep } from '../../hooks/useSteps';

interface StepItemProps {
  step: Step;
  isNextStep?: boolean;
}

export function StepItem({ step, isNextStep }: StepItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(step.title);
  const [notes, setNotes] = useState(step.notes || '');

  const updateStep = useUpdateStep();
  const deleteStep = useDeleteStep();

  const handleStatusChange = (status: StepStatus) => {
    updateStep.mutate({
      id: step.id,
      projectId: step.project_id,
      status,
    });
  };

  const handleSave = () => {
    updateStep.mutate(
      {
        id: step.id,
        projectId: step.project_id,
        title,
        notes: notes || undefined,
      },
      {
        onSuccess: () => setIsEditing(false),
      }
    );
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this step?')) {
      deleteStep.mutate({ id: step.id, projectId: step.project_id });
    }
  };

  return (
    <div
      className={`border rounded-lg p-4 ${
        isNextStep ? 'border-blue-300 bg-blue-50' : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={step.status === 'completed'}
          onChange={(e) =>
            handleStatusChange(e.target.checked ? 'completed' : 'pending')
          }
          className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  disabled={updateStep.isPending}
                  className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span
                  className={`font-medium ${
                    step.status === 'completed'
                      ? 'text-gray-500 line-through'
                      : 'text-gray-900'
                  }`}
                >
                  {step.title}
                </span>
                {isNextStep && (
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                    Next
                  </span>
                )}
              </div>

              {step.description && (
                <p className="mt-1 text-sm text-gray-600">{step.description}</p>
              )}

              <div className="mt-2 flex items-center gap-3 text-sm">
                <span className={`px-2 py-0.5 rounded-full ${getStatusColor(step.status)}`}>
                  {getStatusLabel(step.status)}
                </span>
                {step.due_date && (
                  <span className="text-gray-500">Due: {formatDate(step.due_date)}</span>
                )}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {isExpanded ? 'Less' : 'More'}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  {step.notes && (
                    <div className="mb-3">
                      <div className="text-sm font-medium text-gray-700">Notes</div>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">
                        {step.notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <select
                      value={step.status}
                      onChange={(e) =>
                        handleStatusChange(e.target.value as StepStatus)
                      }
                      className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="blocked">Blocked</option>
                    </select>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={deleteStep.isPending}
                      className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
