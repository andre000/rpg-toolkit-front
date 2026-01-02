import { api } from "../../../lib/api"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { NarrativeItem } from '../types/NarrativeItem'

export const useGetNarrativeItemQuery = () => {
  return useQuery({
    queryKey: ['narrative-item'],
    queryFn: () => api<NarrativeItem[]>('narrative'),
  })
}

export const useGenerateNarrativeItemImageMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) =>
      api(`narrative/create-image?id=${id}`, {
        method: 'POST',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['narrative-item'] })
    },
  })
}
