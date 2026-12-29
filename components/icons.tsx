import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
}

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
}

export function MenuIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2 4h12M2 8h12M2 12h12" />
    </svg>
  )
}

export function CloseIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  )
}

export function SearchIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  )
}

export function ClockIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.5 1.5" />
    </svg>
  )
}

export function LayersIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2L14 5.2L8 8.4L2 5.2L8 2Z" />
      <path d="M2 8.2L8 11.4L14 8.2" />
      <path d="M2 11.2L8 14.4L14 11.2" />
    </svg>
  )
}

export function ChevronUpIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 10L8 5.5L12.5 10" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 6L8 10.5L12.5 6" />
    </svg>
  )
}

export function ExternalLinkIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M9.5 2.5H13.5V6.5" />
      <path d="M13.5 2.5L7.5 8.5" />
      <path d="M12 9.5V13.5H2.5V4H6.5" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2.5 8H13.5" />
      <path d="M9.5 4L13.5 8L9.5 12" />
    </svg>
  )
}

export function ArrowUpRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M6 4.5H11.5V10" />
    </svg>
  )
}

export function ArrowUpIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 13.5V2.5" />
      <path d="M4 6.5L8 2.5L12 6.5" />
    </svg>
  )
}

export function DownloadIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2.5V10.5" />
      <path d="M4.5 7.5L8 11L11.5 7.5" />
      <path d="M2.5 13.5H13.5" />
    </svg>
  )
}

export function BriefcaseIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="5" width="12" height="8.5" />
      <path d="M5.5 5V3H10.5V5" />
      <path d="M2 8.5H14" />
    </svg>
  )
}

export function CompassIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="8" cy="8" r="6" />
      <polygon points="10.5,5.5 8.8,8.8 5.5,10.5 7.2,7.2" />
    </svg>
  )
}

export function MailIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="3.5" width="12" height="9" />
      <path d="M2 4.5L8 9L14 4.5" />
    </svg>
  )
}

export function TerminalIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="1.5" y="2.5" width="13" height="11" />
      <path d="M4.5 6L7 8L4.5 10" />
      <path d="M8.5 10H11.5" />
    </svg>
  )
}

export function CopyIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M3.5 10.5H2.5V2.5H10.5V3.5" />
    </svg>
  )
}

export function CheckIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3 8.5L6.5 12L13 4.5" />
    </svg>
  )
}

export function GlobeIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8H14" />
      <ellipse cx="8" cy="8" rx="3" ry="6" />
    </svg>
  )
}

export function SlidersIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2 4.5H5M9 4.5H14" />
      <rect x="5" y="3" width="4" height="3" />
      <path d="M2 11.5H8M12 11.5H14" />
      <rect x="8" y="10" width="4" height="3" />
    </svg>
  )
}

export function ReturnIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M12.5 3.5V9.5H3.5" />
      <path d="M6.5 6.5L3.5 9.5L6.5 12.5" />
    </svg>
  )
}

export function CommandIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M6 6H10V10H6V6Z" />
      <path d="M6 6V4A1.5 1.5 0 1 0 4.5 5.5H6" />
      <path d="M10 6V4A1.5 1.5 0 1 1 11.5 5.5H10" />
      <path d="M6 10V12A1.5 1.5 0 1 1 4.5 10.5H6" />
      <path d="M10 10V12A1.5 1.5 0 1 0 11.5 10.5H10" />
    </svg>
  )
}

export function CpuIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="4" y="4" width="8" height="8" />
      <rect x="6.5" y="6.5" width="3" height="3" />
      <path d="M6 2V4M10 2V4M6 12V14M10 12V14M2 6H4M2 10H4M12 6H14M12 10H14" />
    </svg>
  )
}

export function BoltIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M9 1.5L3.5 9H8L7 14.5L12.5 7H8L9 1.5Z" />
    </svg>
  )
}

export function FileTextIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 2H10L12.5 4.5V14H3.5V2Z" />
      <path d="M10 2V4.5H12.5" />
      <path d="M5.5 7.5H10.5M5.5 10H10.5" />
    </svg>
  )
}

export function CalendarIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="3.5" width="12" height="10.5" />
      <path d="M2 6.5H14" />
      <path d="M5.5 2V4.5M10.5 2V4.5" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M5.2 8.2L7.1 10.1L11 6.2" />
    </svg>
  )
}

export function AlertTriangleIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2.2L14 13.2H2L8 2.2Z" />
      <path d="M8 6.5V9.5" />
      <path d="M8 11.4V11.6" />
    </svg>
  )
}

export function ShieldIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2L13 4V8C13 11 10.8 13 8 14C5.2 13 3 11 3 8V4L8 2Z" />
      <path d="M6 8L7.5 9.5L10.5 6.5" />
    </svg>
  )
}

export function BuildingIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="3" y="2" width="10" height="12" />
      <path d="M6 5H7M9 5H10M6 8H7M9 8H10M6.5 14V11H9.5V14" />
    </svg>
  )
}

export function ScaleIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2.5V13.5M4.5 13.5H11.5" />
      <path d="M2.5 5H13.5" />
      <path d="M3.5 5L2 9H5L3.5 5Z" />
      <path d="M12.5 5L11 9H14L12.5 5Z" />
    </svg>
  )
}

export function PlayIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <polygon points="4.5,3 12.5,8 4.5,13" />
    </svg>
  )
}

export function PauseIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="4" y="3" width="2.5" height="10" />
      <rect x="9.5" y="3" width="2.5" height="10" />
    </svg>
  )
}

export function ResetIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 8A4.5 4.5 0 1 0 4.8 4.8L3 6.5" />
      <path d="M3 3V6.5H6.5" />
    </svg>
  )
}

export function DiagramIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="2.5" width="4.5" height="3.5" />
      <rect x="9.5" y="2.5" width="4.5" height="3.5" />
      <rect x="5.75" y="10" width="4.5" height="3.5" />
      <path d="M4.25 6V8H11.75V6M8 8V10" />
    </svg>
  )
}

export function GitHubIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

export function LinkedInIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function StarIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <polygon points="8,1.8 9.8,5.8 14.2,6.2 10.8,9.1 11.8,13.5 8,11.2 4.2,13.5 5.2,9.1 1.8,6.2 6.2,5.8" />
    </svg>
  )
}

export function SplitHandleIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M5.5 5L2.5 8L5.5 11" />
      <path d="M8 3.5V12.5" />
      <path d="M10.5 5L13.5 8L10.5 11" />
    </svg>
  )
}

export function ScanIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2.5 5.5V2.5H5.5" />
      <path d="M10.5 2.5H13.5V5.5" />
      <path d="M13.5 10.5V13.5H10.5" />
      <path d="M5.5 13.5H2.5V10.5" />
      <rect x="5.5" y="5.5" width="5" height="5" />
    </svg>
  )
}
