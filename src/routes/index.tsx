import { createFileRoute } from '@tanstack/react-router'
import { GiQuillInk, GiSwordSmithing, GiMagicPotion } from "react-icons/gi";
import Input from '../components/Input'
import Button from '../components/Button'
import Card from '../components/Card'
import Tag from '../components/Tag'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const tags = [
    <Tag key="tag-1">Tag 1</Tag>,
    <Tag key="tag-2">Tag 2</Tag>,
    <Tag key="tag-3">Tag 3</Tag>,
  ]

  return (
    <div className="flex flex-col gap-6 p-8">
      <div className="flex flex-col gap-4 max-w-2xl">
        <Input
          startIcon={<GiQuillInk />}
          placeholder="Gere uma nova inspiração..."
          containerClassName='w-full'
        />

        <div className="flex gap-3">
          <Button variant="primary" startIcon={<GiSwordSmithing />}>Forjar</Button>
          <Button variant="secondary" startIcon={<GiMagicPotion />}>Poção</Button>
        </div>
      </div>

      <Card type="LOCATION" title="Porto das Brumas" tags={tags}>
        <div className="text-gray-400 font-sans italic">
          Uma vila costeira envolta em névoa eterna, onde as lendas dizem que o tempo se comporta de maneira diferente.
        </div>
      </Card>
    </div>
  )
}
