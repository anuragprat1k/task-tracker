export type ProjectStatus = 'active' | 'completed' | 'archived';
export type StepStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Step {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: StepStatus;
  order_index: number;
  due_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface StepUpdate {
  id: string;
  step_id: string;
  content: string;
  created_at: string;
}

export interface ProjectWithSteps extends Project {
  steps: Step[];
}

export interface ProjectTemplate {
  title: string;
  description: string;
  steps: { title: string; description?: string }[];
}

export interface CreateProjectInput {
  title: string;
  description?: string;
  due_date?: string;
}

export interface UpdateProjectInput {
  title?: string;
  description?: string | null;
  status?: ProjectStatus;
  due_date?: string | null;
}

export interface CreateStepInput {
  project_id: string;
  title: string;
  description?: string;
  due_date?: string;
}

export interface UpdateStepInput {
  title?: string;
  description?: string;
  status?: StepStatus;
  order_index?: number;
  due_date?: string | null;
  notes?: string;
}
