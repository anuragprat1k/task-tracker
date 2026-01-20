import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Step, CreateStepInput, UpdateStepInput } from '../types';

export function useCreateStep() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateStepInput) => {
      const { data: existingSteps } = await supabase
        .from('steps')
        .select('order_index')
        .eq('project_id', input.project_id)
        .order('order_index', { ascending: false })
        .limit(1);

      const maxOrder = existingSteps?.[0]?.order_index ?? -1;

      const { data, error } = await supabase
        .from('steps')
        .insert({
          ...input,
          order_index: maxOrder + 1,
        })
        .select()
        .single();

      if (error) throw error;
      return data as Step;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['project', data.project_id] });
    },
  });
}

export function useUpdateStep() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      projectId,
      ...input
    }: UpdateStepInput & { id: string; projectId: string }) => {
      const { data, error } = await supabase
        .from('steps')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { step: data as Step, projectId };
    },
    onSuccess: ({ projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
  });
}

export function useDeleteStep() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, projectId }: { id: string; projectId: string }) => {
      const { error } = await supabase.from('steps').delete().eq('id', id);
      if (error) throw error;
      return { projectId };
    },
    onSuccess: ({ projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
  });
}

export function useReorderSteps() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      projectId,
      steps,
    }: {
      projectId: string;
      steps: { id: string; order_index: number }[];
    }) => {
      const updates = steps.map((step) =>
        supabase
          .from('steps')
          .update({ order_index: step.order_index })
          .eq('id', step.id)
      );

      await Promise.all(updates);
      return { projectId };
    },
    onSuccess: ({ projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
  });
}
