
import type { PropsWithChildren, ReactNode } from 'react'
import {
  FaFeatherPointed,
  FaMapLocationDot,
  FaUser,
  FaGem,
  FaScroll,
} from 'react-icons/fa6'

type CardType = 'LOCATION' | 'NPC' | 'ITEM' | 'PLOT_HOOK'

interface CardProps extends PropsWithChildren {
  className?: string
  type?: CardType
  title?: string
  tags?: ReactNode[]
  actions?: ReactNode[]
  headerActions?: ReactNode
  image?: string
}

const TYPE_STYLES: Record<CardType, string> = {
  LOCATION: 'border-l-sky-500 shadow-glow-location',
  NPC: 'border-l-green-500 shadow-glow-npc',
  ITEM: 'border-l-purple-300 shadow-glow-item',
  PLOT_HOOK: 'border-l-amber-500 shadow-glow-hook',
}

const TYPE_ICONS: Record<CardType, React.ReactNode> = {
  LOCATION: <FaMapLocationDot />,
  NPC: <FaUser />,
  ITEM: <FaGem />,
  PLOT_HOOK: <FaScroll />,
}

const TYPE_LABELS: Record<CardType, string> = {
  LOCATION: 'Local',
  NPC: 'NPC',
  ITEM: 'Item',
  PLOT_HOOK: 'Gancho',
}

const TYPE_COLORS: Record<CardType, string> = {
  LOCATION: 'text-sky-400',
  NPC: 'text-green-400',
  ITEM: 'text-purple-300',
  PLOT_HOOK: 'text-amber-400',
}

const Card = ({ children, className = '', type, title, tags, actions, image, headerActions }: CardProps) => {
  const baseRef =
    'bg-obsidian/85 rounded border-l-[3px] p-5 animate-slide-in relative z-10 transition-all duration-300 hover:translate-x-1'
  const defaultShadow = 'shadow-card-base border-white/8'
  const typeClass = type ? TYPE_STYLES[type] : defaultShadow
  const typeLabel = type ? TYPE_LABELS[type] : ''
  const typeColor = type ? TYPE_COLORS[type] : 'text-gray-400'
  const TypeIcon = type ? TYPE_ICONS[type] : null

  return (
    <div className={`${baseRef} ${typeClass} ${className}`}>

      {title && (
        <div className="flex justify-between items-start mb-3 border-b border-white/5 pb-2">
          <div className="flex flex-col gap-1">
            {type && (
              <span
                className={`text-[10px] font-bold uppercase tracking-[0.15em] ${typeColor} flex items-center gap-1.5`}
              >
                {TypeIcon} {typeLabel}
              </span>
            )}
            <h3
              className="text-2xl text-gray-100 font-title editable outline-none"
              contentEditable={true}
            >
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            {headerActions}
            <button className="text-gray-600 hover:text-gold-400 transition cursor-pointer">
              <FaFeatherPointed />
            </button>
          </div>
        </div>
      )}
      {image && (
        <div className="mb-4 max-h-64 w-full relative group overflow-hidden rounded-md border border-white/10 shadow-inner transition-[max-height] duration-700 ease-in-out hover:max-h-96">
          <img
            src={image}
            alt={title || 'Card Image'}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      )}
      {tags && <div className="flex flex-wrap gap-2 mb-4">{tags}</div>}
      {children}
      {actions && <div className="bg-black/20 -mx-5 -mb-5 px-5 py-3 border-t border-white/5 flex flex-wrap gap-3 items-center">{actions}</div>}
    </div>
  )
}

export default Card
