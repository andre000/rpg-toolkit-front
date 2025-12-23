import type { ComponentProps, ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'

interface SelectProps extends ComponentProps<'select'> {
  label?: string
  startIcon?: ReactNode
  containerClassName?: string
}

const Select = ({
  className = '',
  containerClassName = '',
  startIcon,
  label,
  children,
  ...props
}: SelectProps) => {
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label className="text-xs font-bold uppercase tracking-[0.1em] text-gold-500/80 ml-1 font-title">
          {label}
        </label>
      )}
      <div className="relative flex items-center group">
        {startIcon && (
          <div className="absolute left-3 inset-y-0 flex items-center text-gray-500 group-focus-within:text-gold-400 transition-colors duration-300 pointer-events-none">
            {startIcon}
          </div>
        )}

        <select
          className={`
            w-full bg-obsidian/40 border border-white/10 rounded
            py-2.5 px-4 text-gray-200 font-sans text-base
            appearance-none cursor-pointer
            focus:outline-none focus:border-gold-500/50 focus:bg-obsidian/60 focus:shadow-[0_0_15px_-3px_rgba(251,191,36,0.1)]
            transition-all duration-300
            ${startIcon ? 'pl-10' : ''}
            pr-10
            ${className}
          `}
          {...props}
        >
          {children}
        </select>

        <div className="absolute right-3 inset-y-0 flex items-center text-gray-500 group-focus-within:text-gold-400 transition-colors duration-300 pointer-events-none">
          <FiChevronDown size={20} />
        </div>
      </div>
    </div>
  )
}

export default Select
