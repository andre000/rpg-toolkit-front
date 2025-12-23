import Card from "../../../components/Card"
import Tag from "../../../components/Tag"
import type { NarrativeItem as NarrativeItemType } from "../types/NarrativeItem"
import { NarrativeSuggestion } from "./NarrativeSuggestion"

interface NarrativeItemProps {
  item: NarrativeItemType
}

const NarrativeItem = ({ item }: NarrativeItemProps) => {
  const tags = item.properties.tags?.map((tag, index) => (
    <Tag key={`tag-${index}`}>{tag}</Tag>
  ))

  const actions = item.properties.suggestions?.map((suggestion, index) => (
    <NarrativeSuggestion key={`action-${index}`} suggestion={suggestion} />
  ))

  return (
    <Card type={item.type} title={item.name} tags={tags} actions={actions}>
      <div className="text-gray-400 font-sans italic">
        {item.properties.element_description}
      </div>
      <div className="text-gray-400 font-sans italic">
        {item.properties.visual_description}
      </div>
    </Card>
  )
}

export default NarrativeItem
