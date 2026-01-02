import Card from "../../../components/Card"
import Tag from "../../../components/Tag"
import type { NarrativeItem as NarrativeItemType } from "../types/NarrativeItem"
import { FaImage } from 'react-icons/fa6'
import { useGenerateNarrativeItemImageMutation } from '../api'
import { NarrativeSuggestion } from "./NarrativeSuggestion"

interface NarrativeItemProps {
  item: NarrativeItemType
}

const NarrativeItem = ({ item }: NarrativeItemProps) => {
  const { mutate: generateImage, isPending: isGeneratingImage } =
    useGenerateNarrativeItemImageMutation()

  const tags = item.properties.tags?.map((tag) => (
    <Tag key={`tag-${tag}`}>{tag}</Tag>
  ))

  const actions = item.properties.suggestions?.map((suggestion, index) => (
    <NarrativeSuggestion key={`action-${index}`} suggestion={suggestion} />
  ))

  const headerActions = !item.imageUrl ? (
    <button
      onClick={() => generateImage(item.id)}
      disabled={isGeneratingImage}
      className="text-gray-600 hover:text-purple-400 transition cursor-pointer disabled:opacity-50"
      title="Gerar Imagem"
    >
      <FaImage className={isGeneratingImage ? 'animate-pulse' : ''} />
    </button>
  ) : null

  return (
    <Card
      type={item.type}
      title={item.name}
      tags={tags}
      actions={actions}
      image={item.imageUrl}
      headerActions={headerActions}
    >
      <div className="text-white font-sans">
        {item.properties.element_description}
      </div>
      <hr className="my-2 border-white/20" />
      <div className="text-gray-500 font-sans italic">
        <span>{item.properties.visual_description}</span>
      </div>
    </Card>
  )
}

export default NarrativeItem
