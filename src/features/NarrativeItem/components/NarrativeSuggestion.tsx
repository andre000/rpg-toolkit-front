import type { ComponentProps } from 'react'
import { FaUser, FaScroll, FaGem, FaMapLocationDot } from 'react-icons/fa6'
import Button from '../../../components/Button'
import type { Suggestion, CardType } from '../types/NarrativeItem'

interface NarrativeSuggestionProps extends Omit<ComponentProps<typeof Button>, 'type'> {
  suggestion: Suggestion
}

const TYPE_CONFIG: Record<CardType, { icon: React.ElementType; color: string }> = {
  NPC: { icon: FaUser, color: 'text-green-500' },
  LOCATION: { icon: FaMapLocationDot, color: 'text-sky-500' },
  PLOT_HOOK: { icon: FaScroll, color: 'text-amber-500' },
  ITEM: { icon: FaGem, color: 'text-purple-400' },
}

export function NarrativeSuggestion({ suggestion, className = '', ...props }: NarrativeSuggestionProps) {
  const config = TYPE_CONFIG[suggestion.type]
  const Icon = config.icon

  return (
    <Button
      variant="secondary"
      className={`font-serif min-w-[140px] !justify-start !px-4 bg-white/5 border-white/10 hover:bg-white/10 ${className}`}
      startIcon={<Icon className={`w-3.5 h-3.5 ${config.color}`} />}
      {...props}
    >
      <span className="text-gray-200 tracking-wider text-xs">
        {suggestion.name.toUpperCase()}
      </span>
    </Button>
  )
}
