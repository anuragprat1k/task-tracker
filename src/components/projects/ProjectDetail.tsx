import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProjectWithSteps, ProjectStatus } from '../../types';
import {
  formatDate,
  getProgressPercentage,
  getNextStep,
} from '../../lib/utils';
import { useUpdateProject, useDeleteProject } from '../../hooks/useProjects';

interface ProjectDetailProps {
  project: ProjectWithSteps;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const navigate = useNavigate();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const progress = getProgressPercentage(project.steps);
  const nextStep = getNextStep(project.steps);

  const handleSave = () => {
    updateProject.mutate(
      {
        id: project.id,
        title,
        description: description || null,
      },
      {
        onSuccess: () => setIsEditing(false),
      }
    );
  };

  const handleStatusChange = (status: ProjectStatus) => {
    updateProject.mutate({ id: project.id, status });
  };

  const handleDelete = () => {
    deleteProject.mutate(project.id, {
      onSuccess: () => navigate('/'),
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Project description"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={updateProject.isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
              {project.description && (
                <p className="mt-1 text-gray-600">{project.description}</p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
              >
                Edit
              </button>
              <select
                value={project.status}
                onChange={(e) =>
                  handleStatusChange(e.target.value as ProjectStatus)
                }
                className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-sm text-gray-500 mb-1">Progress</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{progress}%</span>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Steps</div>
              <div className="text-sm">
                {project.steps.filter((s) => s.status === 'completed').length} /{' '}
                {project.steps.length} completed
              </div>
            </div>
          </div>

          {nextStep && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <div className="text-sm font-medium text-blue-800">Next Step</div>
              <div className="text-blue-900">{nextStep.title}</div>
            </div>
          )}

          <div className="flex justify-between items-center text-sm text-gray-500">
            <div>
              Created: {formatDate(project.created_at)}
              {project.due_date && <span> | Due: {formatDate(project.due_date)}</span>}
            </div>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="text-red-600 hover:text-red-700"
            >
              Delete Project
            </button>
          </div>

          {showDeleteConfirm && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 mb-3">
                Are you sure you want to delete this project? This action cannot be
                undone.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleDelete}
                  disabled={deleteProject.isPending}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50"
                >
                  {deleteProject.isPending ? 'Deleting...' : 'Yes, Delete'}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
