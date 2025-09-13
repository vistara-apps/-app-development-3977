import React from 'react'
import { Check } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const PricingCard = ({ 
  title, 
  price, 
  period, 
  features, 
  buttonText, 
  buttonVariant = 'primary',
  popular = false,
  onSelect 
}) => {
  return (
    <Card className={`relative ${popular ? 'ring-2 ring-primary' : ''}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="text-center">
        <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        <div className="mb-4">
          <span className="text-3xl font-bold text-text-primary">${price}</span>
          {period && <span className="text-text-secondary">/{period}</span>}
        </div>
        
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-text-secondary">
              <Check size={16} className="text-accent mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <Button
          variant={buttonVariant}
          className="w-full"
          onClick={onSelect}
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  )
}

export default PricingCard