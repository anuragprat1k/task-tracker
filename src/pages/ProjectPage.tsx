import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProject } from '../hooks/useProjects';
import { useCreateStep } from '../hooks/useSteps';
import { ProjectDetail } from '../components/projects/ProjectDetail';
import { StepList } from '../components/steps/StepList';
import { StepForm } from '../components/steps/StepForm';

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const [showAddStep, setShowAddStep] = useState(false);

  const { data: project, isLoading, error } = useProject(id!);
  const createStep = useCreateStep();

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-4" />
        <div className="h-32 bg-gray-200 rounded mb-4" />
        <div className="space-y-3">
          <div className="h-16 bg-gray-200 rounded" />
          <div className="h-16 bg-gray-200 rounded" />
          <div className="h-16 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Failed to load project</p>
        <Link to="/" className="text-blue-600 hover:text-blue-700">
          Return to dashboard
        </Link>
      </div>
    );
  }

  const handleAddStep = (data: { project_id: string; title: string; description?: string; due_date?: string }) => {
    createStep.mutate(data, {
      onSuccess: () => setShowAddStep(false),
    });
  };

  return (
    <div>
      <Link
        to="/"
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
      >
        <svg
          className="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to projects
      </Link>

      <ProjectDetail project={project} />

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Steps</h2>
        {!showAddStep && (
          <button
            onClick={() => setShowAddStep(true)}
            className="px-3 py-1 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50"
          >
            Add Step
          </button>
        )}
      </div>

      {showAddStep && (
        <div className="mb-4">
          <StepForm
            projectId={project.id}
            onSubmit={handleAddStep}
            onCancel={() => setShowAddStep(false)}
            loading={createStep.isPending}
          />
        </div>
      )}

      <StepList steps={project.steps} />
    </div>
  );
}
