import * as React from "react"

// Button-Varianten für verschiedene Stile
const buttonVariants = {
  default: "bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5",
  destructive: "bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5",
  outline: "border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5",
  secondary: "bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5",
  ghost: "hover:bg-gray-100 hover:text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all duration-200",
  link: "text-primary-500 underline-offset-4 hover:underline font-semibold py-3 px-6 rounded-xl transition-all duration-200",
}

const buttonSizes = {
  default: "h-12 px-6 py-3",
  sm: "h-9 rounded-xl px-3",
  lg: "h-14 rounded-2xl px-8 text-base",
  icon: "h-10 w-10",
}

// Button-Interface
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants
  size?: keyof typeof buttonSizes
}

// Haupt-Button-Komponente
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    const classes = `${baseClasses} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`.trim()
    
    return (
      <button
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
