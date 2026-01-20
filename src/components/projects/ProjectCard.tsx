import { Link } from 'react-router-dom';
import type { Project, Step } from '../../types';
import { formatDate, getProgressPercentage, getNextStep } from '../../lib/utils';

interface ProjectCardProps {
  project: Project & { steps?: Step[] };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const steps = project.steps || [];
  const progress = getProgressPercentage(steps);
  const nextStep = getNextStep(steps);

  return (
    <Link
      to={`/project/${project.id}`}
      className="block bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full ${
            project.status === 'completed'
              ? 'bg-green-100 text-green-800'
              : project.status === 'archived'
              ? 'bg-gray-100 text-gray-800'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {project.status}
        </span>
      </div>

      {project.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {project.description}
        </p>
      )}

      <div className="mb-3">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {nextStep && (
        <div className="text-sm">
          <span className="text-gray-500">Next: </span>
          <span className="text-gray-900">{nextStep.title}</span>
        </div>
      )}

      {project.due_date && (
        <div className="mt-2 text-sm text-gray-500">
          Due: {formatDate(project.due_date)}
        </div>
      )}
    </Link>
  );
}
