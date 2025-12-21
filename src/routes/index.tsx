import { createFileRoute } from '@tanstack/react-router'
import Card from '../components/Card'


export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div>
      <Card type="LOCATION" title="Porto das Brumas">
        CARD <br /><br /><br /><br />
      </Card>
    </div>
  )
}
