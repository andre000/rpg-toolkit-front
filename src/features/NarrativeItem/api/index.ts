import { api } from "../../../lib/api"
import { useQuery } from '@tanstack/react-query'
import type { NarrativeItem } from '../types/NarrativeItem'

export const useGetNarrativeItemQuery = () => {
  return useQuery({
    queryKey: ['narrative-item'],
    queryFn: () => api<NarrativeItem[]>('narrative'),
  })
}
