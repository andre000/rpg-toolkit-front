import { createFileRoute } from '@tanstack/react-router'
import { NarrativeItem, useGetNarrativeItemQuery } from '../features/NarrativeItem'
import { NewNarrative } from '../features/NewNarrative'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const { data, isPending, error } = useGetNarrativeItemQuery()

  if (isPending) return <div>Carregando...</div>
  if (error) return <div>Erro ao carregar dados</div>
  if (!data) return <div>Nenhum dado encontrado</div>

  return (
    <>
      <div className="flex flex-col gap-6 pb-2 px-8">
        <NewNarrative />
      </div>
      <div className="flex flex-col gap-6 p-8">
        {data.map((item) => (
          <NarrativeItem key={item.id} item={item} />
        ))}
      </div>
    </>
  )
}
