import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProjects, useCreateProject } from '../hooks/useProjects';
import { useCreateStep } from '../hooks/useSteps';
import { ProjectList } from '../components/projects/ProjectList';
import { ProjectForm } from '../components/projects/ProjectForm';
import { projectTemplates } from '../data/templates';
import type { ProjectStatus, ProjectTemplate } from '../types';

export function Dashboard() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status') as ProjectStatus | null;
  const [showNewProject, setShowNewProject] = useState(false);

  const { data: projects, isLoading } = useProjects(status || undefined);
  const createProject = useCreateProject();
  const createStep = useCreateStep();

  const handleCreateProject = async (data: { title: string; description?: string; due_date?: string }) => {
    createProject.mutate(data, {
      onSuccess: () => setShowNewProject(false),
    });
  };

  const handleSelectTemplate = async (template: ProjectTemplate) => {
    const project = await createProject.mutateAsync({
      title: template.title,
      description: template.description,
    });

    for (let i = 0; i < template.steps.length; i++) {
      await createStep.mutateAsync({
        project_id: project.id,
        title: template.steps[i].title,
        description: template.steps[i].description,
      });
    }

    setShowNewProject(false);
  };

  const getPageTitle = () => {
    switch (status) {
      case 'active':
        return 'Active Projects';
      case 'completed':
        return 'Completed Projects';
      case 'archived':
        return 'Archived Projects';
      default:
        return 'All Projects';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
        {!showNewProject && (
          <button
            onClick={() => setShowNewProject(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            New Project
          </button>
        )}
      </div>

      {showNewProject && (
        <div className="mb-6">
          <ProjectForm
            onSubmit={handleCreateProject}
            onCancel={() => setShowNewProject(false)}
            loading={createProject.isPending}
            templates={projectTemplates}
            onSelectTemplate={handleSelectTemplate}
          />
        </div>
      )}

      <ProjectList projects={projects || []} loading={isLoading} />
    </div>
  );
}
