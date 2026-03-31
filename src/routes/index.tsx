import { createFileRoute } from '@tanstack/react-router'
import { Timeline } from '../features/Timeline'
import { useGetNarrativeItemQuery } from '../features/NarrativeItem'
import { NewNarrative } from '../features/NewNarrative'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const { data, isPending, error } = useGetNarrativeItemQuery()

  if (isPending) return <div className="p-8 text-white">Carregando...</div>
  if (error) return <div className="p-8 text-red-400">Erro ao carregar dados</div>
  if (!data) return <div className="p-8 text-white">Nenhum dado encontrado</div>

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-6rem)] max-h-[calc(100vh-6rem)]">
      <div className="flex-none px-4 md:px-8">
        <NewNarrative />
      </div>
      <div className="flex-1 min-h-0 px-4 md:px-8 pb-4">
        <Timeline items={data} />
      </div>
    </div>
  )
}
