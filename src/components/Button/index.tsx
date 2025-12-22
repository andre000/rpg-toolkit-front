import type { ComponentProps, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
  startIcon?: ReactNode
  endIcon?: ReactNode
  isLoading?: boolean
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-gold-600/20 border-gold-500/30 text-gold-400 hover:bg-gold-600/30 hover:border-gold-500/50 shadow-[0_0_15px_-5px_rgba(245,158,11,0.2)]',
  secondary: 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20',
  ghost: 'bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:text-gray-200',
  outline: 'bg-transparent border-white/20 text-gray-300 hover:border-gold-500/50 hover:text-gold-400',
  danger: 'bg-red-950/20 border-red-500/30 text-red-400 hover:bg-red-950/40 hover:border-red-500/50',
}

const Button = ({
  children,
  className = '',
  variant = 'secondary',
  startIcon,
  endIcon,
  isLoading,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`
        relative inline-flex items-center justify-center gap-2
        px-4 py-2 rounded border
        text-sm font-bold uppercase tracking-widest
        transition-all duration-300 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANT_STYLES[variant]}
        ${className}
      `}
      {...props}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-inherit rounded">
          <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}

      <span className={`inline-flex items-center gap-2 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {startIcon && (
          <span className="text-base transition-transform group-hover:scale-110">
            {startIcon}
          </span>
        )}

        {children}

        {endIcon && (
          <span className="text-base transition-transform group-hover:scale-110">
            {endIcon}
          </span>
        )}
      </span>
    </button>
  )
}

export default Button
