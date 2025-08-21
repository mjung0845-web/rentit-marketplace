import * as React from "react"

// Card-Interface
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

// Haupt-Card-Komponente
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", ...props }, ref) => {
    const classes = `bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 ${className}`.trim()
    
    return (
      <div
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
Card.displayName = "Card"

// Card-Header-Komponente
const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => {
    const classes = `flex flex-col space-y-1.5 p-6 ${className}`.trim()
    
    return (
      <div
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
CardHeader.displayName = "CardHeader"

// Card-Title-Komponente
const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className = "", ...props }, ref) => {
    const classes = `text-2xl font-semibold leading-none tracking-tight ${className}`.trim()
    
    return (
      <h3
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
CardTitle.displayName = "CardTitle"

// Card-Description-Komponente
const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className = "", ...props }, ref) => {
    const classes = `text-sm text-gray-600 ${className}`.trim()
    
    return (
      <p
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
CardDescription.displayName = "CardDescription"

// Card-Content-Komponente
const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => {
    const classes = `p-6 pt-0 ${className}`.trim()
    
    return (
      <div
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
CardContent.displayName = "CardContent"

// Card-Footer-Komponente
const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => {
    const classes = `flex items-center p-6 pt-0 ${className}`.trim()
    
    return (
      <div
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
