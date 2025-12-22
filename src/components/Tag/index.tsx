import type { ReactNode } from 'react'
import { FaTag } from 'react-icons/fa6'

interface TagProps {
  children: ReactNode
}

const Tag = ({ children }: TagProps) => {
  return (
    <div className="text-xs bg-black/40 text-gray-400 px-2 py-0.5 border border-gray-800 flex items-center gap-1 font-body italic">
      <FaTag /> {children}
    </div>
  )
}

export default Tag
