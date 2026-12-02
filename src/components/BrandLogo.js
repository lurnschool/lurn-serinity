import { cn } from './ui/utils'

const SIZES = {
  sm: 'scale-90 origin-left',
  md: '',
  lg: '',
  xl: '',
  '2xl': '',
  '3xl': '',
}

export default function BrandLogo({ size = 'md', className = '', alt = 'City Coaching' }) {
  return (
    <span className={cn('city-brand', SIZES[size], className)} aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/city-mark.png" width="36" height="36" alt="" className="city-brand-mark" />
      <span className="city-brand-type" aria-hidden="true">City<span>Coaching</span></span>
    </span>
  )
}
