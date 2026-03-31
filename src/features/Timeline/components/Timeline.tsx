import { NarrativeItem } from '../../NarrativeItem'
import type { NarrativeItem as NarrativeItemType } from '../../NarrativeItem/types/NarrativeItem'

interface TimelineProps {
  items?: NarrativeItemType[]
}

const Timeline = ({ items = [] }: TimelineProps) => {
  return (
    <div className="w-full h-full overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-700/50 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-600">
      <div className="flex flex-col gap-6 pb-4">
        {items.map((item) => (
          <NarrativeItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default Timeline
