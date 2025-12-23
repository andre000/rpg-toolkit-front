import { api } from "../../../lib/api"
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { NewNarrativeProps } from '../types/NewNarrativeProps'

export const useGenerateNarrativeItemMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (props: NewNarrativeProps) => api('narrative/generate', {
      method: 'POST',
      body: JSON.stringify(props),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['narrative-item'] })
    }
  })
}
