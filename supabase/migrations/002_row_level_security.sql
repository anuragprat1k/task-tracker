-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE step_updates ENABLE ROW LEVEL SECURITY;

-- Projects policies
CREATE POLICY "Users can view their own projects"
  ON projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own projects"
  ON projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects"
  ON projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects"
  ON projects FOR DELETE
  USING (auth.uid() = user_id);

-- Steps policies (through project ownership)
CREATE POLICY "Users can view steps of their projects"
  ON steps FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = steps.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create steps in their projects"
  ON steps FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = steps.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update steps in their projects"
  ON steps FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = steps.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete steps in their projects"
  ON steps FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = steps.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- Step updates policies (through step -> project ownership)
CREATE POLICY "Users can view step updates of their projects"
  ON step_updates FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM steps
      JOIN projects ON projects.id = steps.project_id
      WHERE steps.id = step_updates.step_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create step updates in their projects"
  ON step_updates FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM steps
      JOIN projects ON projects.id = steps.project_id
      WHERE steps.id = step_updates.step_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete step updates in their projects"
  ON step_updates FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM steps
      JOIN projects ON projects.id = steps.project_id
      WHERE steps.id = step_updates.step_id
      AND projects.user_id = auth.uid()
    )
  );
